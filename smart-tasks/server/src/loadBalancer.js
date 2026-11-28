// A minimal Layer-7 (HTTP) load balancer built on Node's core `http` module.
// Educational: in production you'd use Nginx / HAProxy / a cloud LB (see nginx.conf).
//
// Run:  LB_STRATEGY=round-robin node src/loadBalancer.js
//       LB_STRATEGY=least-connections node src/loadBalancer.js
import http from 'node:http';

const LB_PORT = Number(process.env.LB_PORT) || 8080;
const STRATEGY = process.env.LB_STRATEGY || 'round-robin';
const HEALTH_INTERVAL_MS = 5000;

// The pool of backend instances. Override with BACKENDS=http://host:port,http://host:port
const backends = (process.env.BACKENDS || 'http://localhost:3001,http://localhost:3002,http://localhost:3003')
  .split(',')
  .map((url) => ({
    url: new URL(url.trim()),
    healthy: true,       // optimistic until the first health check says otherwise
    activeConnections: 0 // requests currently in flight (used by least-connections)
  }));

// ---------- Selection algorithms ----------

let rrIndex = 0;
function roundRobin(pool) {
  const backend = pool[rrIndex % pool.length];
  rrIndex++;
  return backend;
}

function leastConnections(pool) {
  return pool.reduce((best, b) => (b.activeConnections < best.activeConnections ? b : best));
}

const strategies = { 'round-robin': roundRobin, 'least-connections': leastConnections };
const pick = strategies[STRATEGY];
if (!pick) throw new Error(`Unknown LB_STRATEGY "${STRATEGY}". Use: ${Object.keys(strategies).join(', ')}`);

function chooseBackend() {
  const healthy = backends.filter((b) => b.healthy);
  return healthy.length ? pick(healthy) : null;
}

// ---------- Active health checks ----------
// Periodically hit /health on every backend; flip `healthy` accordingly.

function checkHealth(backend) {
  const req = http.get(new URL('/health', backend.url), { timeout: 2000 }, (res) => {
    res.resume(); // drain the body; we only care about the status code
    setHealth(backend, res.statusCode === 200);
  });
  req.on('timeout', () => req.destroy(new Error('timeout')));
  req.on('error', () => setHealth(backend, false));
}

function setHealth(backend, healthy) {
  if (backend.healthy !== healthy) {
    console.log(`[health] ${backend.url.host} is now ${healthy ? 'UP' : 'DOWN'}`);
  }
  backend.healthy = healthy;
}

setInterval(() => backends.forEach(checkHealth), HEALTH_INTERVAL_MS);
backends.forEach(checkHealth);

// ---------- Reverse proxy ----------

const server = http.createServer((clientReq, clientRes) => {
  const backend = chooseBackend();
  if (!backend) {
    clientRes.writeHead(503, { 'Content-Type': 'application/json' });
    return clientRes.end(JSON.stringify({ error: 'No healthy backends available' }));
  }

  backend.activeConnections++;
  let released = false;
  const release = () => {
    if (!released) { released = true; backend.activeConnections--; }
  };

  const proxyReq = http.request(
    {
      hostname: backend.url.hostname,
      port: backend.url.port,
      path: clientReq.url,
      method: clientReq.method,
      headers: {
        ...clientReq.headers,
        // Tell the backend who the real client is (it only sees the LB's IP otherwise)
        'x-forwarded-for': clientReq.socket.remoteAddress,
        'x-forwarded-host': clientReq.headers.host,
      },
    },
    (proxyRes) => {
      // Stream the backend's response straight back to the client
      clientRes.writeHead(proxyRes.statusCode, proxyRes.headers);
      proxyRes.pipe(clientRes);
      proxyRes.on('end', release);
    }
  );

  // Passive health check: if we can't reach the backend, mark it down immediately
  // instead of waiting for the next active check.
  proxyReq.on('error', (err) => {
    release();
    setHealth(backend, false);
    console.error(`[proxy] ${backend.url.host} failed: ${err.code || err.message}`);
    if (!clientRes.headersSent) {
      clientRes.writeHead(502, { 'Content-Type': 'application/json' });
    }
    clientRes.end(JSON.stringify({ error: 'Bad gateway' }));
  });

  clientRes.on('close', release); // client hung up early

  // Stream the client's request body (e.g. POST JSON) to the backend
  clientReq.pipe(proxyReq);
});

server.listen(LB_PORT, () => {
  console.log(`Load balancer (${STRATEGY}) on :${LB_PORT} -> ${backends.map((b) => b.url.host).join(', ')}`);
});

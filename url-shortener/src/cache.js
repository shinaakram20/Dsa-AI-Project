import { Redis } from 'ioredis';

const redis = new Redis(process.env.REDIS_URL ?? 'redis://localhost:6379', {
  enableOfflineQueue: false, // if Redis is down, fail immediately
  commandTimeout: 100, // never wait more than 100 ms
});
redis.on('error', (err) => console.error('Redis error:', err.message));

const ONE_DAY = 24 * 60 * 60;

export async function getCached(code) {
  try {
    return await redis.get(`link:${code}`);
  } catch {
    return null; // treat a broken cache like a cache miss
  }
}

export async function saveToCache(code, longUrl, expiresAt) {
  // Never keep a link longer than its remaining life
  const secondsLeft = expiresAt ? Math.floor((expiresAt - Date.now()) / 1000) : ONE_DAY;
  const ttl = Math.min(ONE_DAY, secondsLeft);
  if (ttl <= 0) return;
  try {
    await redis.set(`link:${code}`, longUrl, 'EX', ttl);
  } catch {
    // The redirect still works without the cache
  }
}

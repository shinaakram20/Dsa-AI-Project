import rateLimit from 'express-rate-limit';
import { RedisStore } from 'rate-limit-redis';
import { redis } from '../redis.js';


function makeLimiter({windowMs, limit, prefix, message}) {
    return rateLimit({
        windowMs,
        limit,
        standardHeaders: 'draft-7',
        legacyHeaders: false,
        store: new RedisStore({
        sendCommand: (command, ...args) => redis.call(command, ...args),
        prefix,
        }),
        handler: (req, res) => res.status(429).json({ error: message }),
    })
}

export const apiLimiter = makeLimiter({
  windowMs: 60 * 1000,
  limit: 100,
  prefix: 'rl:api:',
  message: 'Too many requests. Try again in a minute.',
});

export const loginLimiter = makeLimiter({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  prefix: 'rl:login:',
  message: 'Too many login attempts. Try again in 15 minutes.',
});
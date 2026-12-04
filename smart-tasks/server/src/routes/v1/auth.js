import { Router } from 'express';
import argon2 from 'argon2';
import User from '../../models/User.js';
import Session from '../../models/Session.js';
import { AppError } from '../../errors.js';
import { validate } from '../../middleware/validate.js';
import { requireAuth } from '../../middleware/auth.js';
import { registerSchema, loginSchema } from '../../schemas/auth.js';
import { hashToken } from '../../services/tokens.js';
import { createSession, clearRefreshCookie } from '../../services/session.js';

const router = Router();

router.post('/register', validate(registerSchema), async (req, res) => {
  const { email, password } = req.validated;
  const passwordHash = await argon2.hash(password);
  try {
    const user = await User.create({ email, passwordHash });
    res.status(201).json(user);
  } catch (err) {
    if (err.code === 11000) throw new AppError(409, 'An account with this email already exists');
    throw err;
  }
});

// Phase 3 replaces this with a protected version
router.post('/login', validate(loginSchema), async (req, res) => {
  const { email, password } = req.validated;
  const user = await User.findOne({ email }).select('+passwordHash');
  const valid = user?.passwordHash && (await argon2.verify(user.passwordHash, password));
  if (!valid) throw new AppError(401, 'Invalid email or password');
  const accessToken = await createSession(req, res, user);
  res.json({ accessToken });
});

router.post('/refresh', async (req, res) => {
  const token = req.cookies.refresh_token;
  if (!token) throw new AppError(401, 'No refresh token');

  const session = await Session.findOne({ tokenHash: hashToken(token) });
  if (!session || session.expiresAt < new Date()) {
    throw new AppError(401, 'Session expired. Log in again.');
  }

  if (session.revokedAt) {
    await Session.updateMany({ familyId: session.familyId }, { revokedAt: new Date() });
    clearRefreshCookie(res);
    throw new AppError(401, 'Session revoked. Log in again.');
  }

  const used = await Session.findOneAndUpdate(
    { _id: session._id, revokedAt: null },
    { revokedAt: new Date() }
  );
  if (!used) throw new AppError(401, 'Session revoked. Log in again.');

  const user = await User.findById(session.user);
  if (!user) throw new AppError(401, 'Account not found');

  const accessToken = await createSession(req, res, user, session.familyId);
  res.json({ accessToken });
});

router.post('/logout', async (req, res) => {
  const token = req.cookies.refresh_token;
  if (token) {
    await Session.updateOne({ tokenHash: hashToken(token) }, { revokedAt: new Date() });
  }
  clearRefreshCookie(res);
  res.status(204).send();
});

router.post('/logout-all', requireAuth, async (req, res) => {
  await Session.updateMany({ user: req.user.id, revokedAt: null }, { revokedAt: new Date() });
  clearRefreshCookie(res);
  res.status(204).send();
});

router.get('/sessions', requireAuth, async (req, res) => {
  const sessions = await Session.find({
    user: req.user.id,
    revokedAt: null,
    expiresAt: { $gt: new Date() },
  }).select('userAgent ip createdAt');
  res.json(sessions);
});

router.delete('/sessions/:id', requireAuth, async (req, res) => {
  const result = await Session.updateOne(
    { _id: req.params.id, user: req.user.id, revokedAt: null },
    { revokedAt: new Date() }
  );
  if (result.matchedCount === 0) throw new AppError(404, 'Session not found');
  res.status(204).send();
});

router.get('/me', requireAuth, async (req, res) => {
  const user = await User.findById(req.user.id);
  if (!user) throw new AppError(404, 'User not found');
  res.json(user);
});

export default router;
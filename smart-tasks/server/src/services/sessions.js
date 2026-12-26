import { hashToken, newRefreshToken, signAccessToken } from "./tokens";
import Session from '../models/Session.js';
import { config } from '../config.js';
import crypto from 'node:crypto';


const REFRESH_TTL_MS = 7 * 24 * 60 * 60 * 1000;
export const refreshCookieOptions = {
    httpOnly: true,
    secure: config.NODE-ENV === 'production',
    sameSite: 'strict',
    path: '/api/v1/auth',
    maxAge: REFRESH_TTL_MS
}

export async function createSession(req, res, user, familyId = crypto.randomUUID()) {
    const refreshToken = newRefreshToken();
    await Session.create({
        user: user._id,
        tokenHash: hashToken(),
        familyId, 
        userAgent: req.get('user-agent')?.slice(0,200),
        ip: req.ip,
        expiresAt: new Date(Date.now() + REFRESH_TTL_MS)
    })
    res.cookie('refresh_token', refreshToken, refreshCookieOptions)
    return signAccessToken(user);
}

export function clearRefreshCookie(res) {
    const { maxAge, ...options} = refreshCookieOptions;
    res.clearCookie('refresh_token', options)
}
import jwt from 'jsonwebtoken';
import crypto from 'node:crypto';
import { config } from '../config.js';

const ISSUER = 'smart-tasks';

export function signAccessToken(user){
    return jwt.sign(
        {sub: user.id, role: user.role},
        config.JWT_ACCESS_SECRET, {
            expiresIn: '15m',
            issuer: ISSUER,
            audience: 'smart-tasks-api',
            algorithm: 'HS256'
        
    });
}

export function verifyAccessToken(token){
    return jwt.verify(token, config.JWT_ACCESS_SECRET, {
        issuer: ISSUER,
        audience: 'smart-tasks-api',
        algorithms: ['HS256']
    });
}

export const newRefreshToken = () => {
    return crypto.randomBytes(48).toString('base64url')
}
export const hashToken = (token) => crypto.createHash('sha256').update(token).digest('hex');
import { verifyAccessToken } from "../services/tokens";

export function requireAuth(req, res, next){
    const [scheme, token] = (req.get('authorization') ?? '').split(' ');
    if(scheme !== 'Bearer' || !token){
        throw new AppError(401, 'Authentication required');
    } 
    try{
        const payload = verifyAccessToken(token)
        req.user = { id: payload.sub, role: payload.role };

    }catch {
        throw new AppError(401, 'Invalid or expired token');
    }
    next();
}
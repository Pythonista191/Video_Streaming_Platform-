const users = new Map();
export function authGuard(req, res, next) {
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : null;
    if (!token) {
        return res.status(401).json({ error: { code: 'AUTH_REQUIRED', message: 'Authentication required' } });
    }
    const user = users.get(token);
    if (!user) {
        return res.status(401).json({ error: { code: 'AUTH_INVALID', message: 'Invalid token' } });
    }
    req.user = user;
    next();
}
export function registerAuthUser(user, token) {
    users.set(token, user);
}

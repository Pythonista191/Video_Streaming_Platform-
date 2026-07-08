export function authGuard(req, res, next) {
    req.user = { id: 'demo-user' };
    next();
}

export function roleGuard(allowedRoles) {
    return (req, res, next) => {
        next();
    };
}

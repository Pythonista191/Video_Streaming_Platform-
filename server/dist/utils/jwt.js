import jwt from 'jsonwebtoken';
export function signToken(payload, secret) {
    return jwt.sign(payload, secret);
}
export function verifyToken(token, secret) {
    return jwt.verify(token, secret);
}

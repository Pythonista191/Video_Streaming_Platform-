import jwt from 'jsonwebtoken';

export function signToken(payload: Record<string, unknown>, secret: string) {
  return jwt.sign(payload, secret);
}

export function verifyToken(token: string, secret: string) {
  return jwt.verify(token, secret);
}

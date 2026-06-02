import jwt from 'jsonwebtoken';
export function createToken(payload){ return jwt.sign(payload, process.env.JWT_SECRET || 'dev-secret', { expiresIn:'7d' }); }
export function verifyToken(token){ try { return jwt.verify(token, process.env.JWT_SECRET || 'dev-secret'); } catch { return null; } }

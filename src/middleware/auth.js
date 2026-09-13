import jwt from 'jsonwebtoken';
import { NextResponse } from 'next/server';

const ACCESS_SECRET = process.env.ACCESS_SECRET || 'expense-mate-dev-secret';

export function authMiddleware(handler) {
  return async (req, next) => {
    try {
      const authorization = req.headers.get('authorization') || req.headers.get('Authorization');

      if (!authorization || !authorization.startsWith('Bearer ')) {
        return NextResponse.json(
          { message: 'Authentication required. Please log in again.' },
          { status: 401 }
        );
      }

      const token = authorization.replace(/^Bearer\s+/i, '').trim();

      if (!token) {
        return NextResponse.json(
          { message: 'Authentication required. Please log in again.' },
          { status: 401 }
        );
      }

      const payload = jwt.verify(token, ACCESS_SECRET);
      const userId = payload?.sub || payload?.userId || payload?.id;

      if (!userId) {
        return NextResponse.json(
          { message: 'Invalid session token.' },
          { status: 401 }
        );
      }

      req.userId = userId;
      return handler(req, next);
    } catch (error) {
      const message =
        error?.name === 'TokenExpiredError'
          ? 'Your session has expired. Please log in again.'
          : error?.message === 'jwt malformed'
            ? 'Invalid session token.'
            : 'Unauthorized access.';

      return NextResponse.json({ message }, { status: 401 });
    }
  };
}

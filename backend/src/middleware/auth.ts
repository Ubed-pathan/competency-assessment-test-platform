import { Request, Response, NextFunction } from 'express';
import { verifyAccessToken } from '../utils/jwt';
import { IApiResponse, IAuthRequest } from '../types/simple';

export interface AuthenticatedRequest extends Request {
  user?: {
    userId: string;
    email: string;
    role: string;
  };
}

export const authenticateToken = (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void => {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    const response: IApiResponse = {
      success: false,
      message: 'Access token required'
    };
    res.status(401).json(response);
    return;
  }

  const payload = verifyAccessToken(token);
  if (!payload) {
    const response: IApiResponse = {
      success: false,
      message: 'Invalid or expired token'
    };
    res.status(403).json(response);
    return;
  }

  req.user = {
    userId: payload.userId,
    email: payload.email,
    role: payload.role
  };

  next();
};

export const requireRole = (...roles: string[]) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      const response: IApiResponse = {
        success: false,
        message: 'Authentication required'
      };
      res.status(401).json(response);
      return;
    }

    if (!roles.includes(req.user.role)) {
      const response: IApiResponse = {
        success: false,
        message: 'Insufficient permissions'
      };
      res.status(403).json(response);
      return;
    }

    next();
  };
};

export const requireAdmin = requireRole('admin');
export const requireAdminOrSupervisor = requireRole('admin', 'supervisor');

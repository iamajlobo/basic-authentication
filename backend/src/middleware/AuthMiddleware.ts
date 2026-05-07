import { Request, Response, NextFunction } from "express";
import { TokenPayload, verifyAccessToken } from "../utils/jwt";

export interface AuthRequest extends Request {
  user?: any;
}

export const authenticate = (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith("Bearer ")) {
      res.status(401).json({
        status: false,
        message: "Unauthorized",
      });
    }
    const token = authHeader?.split(" ")[1] as string;
    const decoded = verifyAccessToken(token) as TokenPayload;
    req.user = {id:decoded.id,email:decoded.email};
    next();
  } catch (error) {
    res.status(401).json({
      status: false,
      message: "Invalid Token",
    });
  }
};

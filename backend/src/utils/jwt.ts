import jwt, { JwtPayload } from "jsonwebtoken";
import { Response } from "express";
import dotenv from "dotenv";
dotenv.config();
export type TokenPayload = JwtPayload & {
  id: string;
  email: string;
};

const ACCESS_SECRET = process.env.ACCESS_TOKEN_SECRET!;
const REFRESH_SECRET = process.env.REFRESH_TOKEN_SECRET!;

/**
 * Used to generate Access Token
 * @param payload
 * @returns Access Token
 */
export const generateAccessToken = (payload: TokenPayload) => {
  return jwt.sign(payload, ACCESS_SECRET, {
    expiresIn: "15m",
  });
};

/**
 * Used to Generate Refresh token
 * @param payload
 * @returns Refresh Token
 */
export const generateRefreshToken = (payload: TokenPayload) => {
  return jwt.sign(payload, REFRESH_SECRET, {
    expiresIn: "7d",
  });
};

/**
 * Use to verify Access Token
 * @param token
 * @returns true or false
 */
export const verifyAccessToken = (token: string) => {
  return jwt.verify(token, ACCESS_SECRET);
};

/**
 * Use to verify Refresh Token
 * @param token
 * @returns true or false
 */
export const verifyRefreshToken = (token: string) => {
  return jwt.verify(token, REFRESH_SECRET);
};

/**
 * Send the token as httpOnly Cookie
 * @param res
 * @param token
 */
export const sendRefreshToken = (res: Response, token: string) => {
  res.cookie("refresh_token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
};

export const clearRefreshToken = (res: Response) => {
  res.clearCookie("refresh_token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
  });
};

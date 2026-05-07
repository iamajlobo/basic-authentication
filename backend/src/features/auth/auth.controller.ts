import { Request, Response } from "express";
import { getCurrent, login, logout, refresh, register } from "./auth.service";
import {
    clearRefreshToken,
  generateAccessToken,
  generateRefreshToken,
  sendRefreshToken,
} from "../../utils/jwt";
import { AuthRequest } from "../../middleware/AuthMiddleware";

/**
 * Controller For Registration
 * @param req
 * @param res
 * @returns Response
 */
export const registerController = async (req: Request, res: Response) => {
  try {
    const user = await register(req.body);
    return res.status(201).json({
      status: true,
      message: "User registered successfully",
      user,
    });
  } catch (error: any) {
    return res.status(400).json({
      status: false,
      error: error.message,
    });
  }
};

export const loginController = async (req: Request, res: Response) => {
  try {
    const user = await login(req.body);
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    await sendRefreshToken(res, refreshToken);
    res.status(200).json({
      status: true,
      message: "Login successfully",
      user,
      accessToken,
    });
  } catch (error: any) {
    return res.status(401).json({
      status: false,
      error: error.message,
    });
  }
};

export const meController = async (req: AuthRequest, res: Response) => {
  try {
    const user = await getCurrent(req.user.email);
    res.status(200).json({
      status: true,
      message: "User profile fetched successfully",
      user,
    });
  } catch (error: any) {
    res.status(401).json({
      statur: false,
      error: error.message,
    });
  }
};

export const refreshController = async (req: Request, res: Response) => {
  try {
    const token = req.cookies.refresh_token;

    const user = await refresh(token);
    const accessToken = generateAccessToken(user);

    res.status(200).json({
      status: true,
      message: "Token verified successfully",
      user,
      accessToken,
    });
  } catch (error: any) {
    return res.status(401).json({
      status: false,
      error: error.message,
    });
  }
};

export const logoutController = async (req: Request, res: Response) => {
  try {
    await logout(req.cookies.refresh_token);

    clearRefreshToken(res);

    res.status(200).json({
        status:true,
        message: "Logged out successfully",
    })
  } catch (error: any) {
    res.status(500).json({
      status: false,
      error: error.message,
    });
  }
};

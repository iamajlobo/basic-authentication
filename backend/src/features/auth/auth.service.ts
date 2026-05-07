import { comparePassword, hashPassword } from "../../utils/hash";
import { TokenPayload, verifyRefreshToken } from "../../utils/jwt";
import { createUser, findUserByEmail } from "./auth.model";
import { LoginDTO, RegisterDTO } from "./auth.types";

/**
 * Used to register new user
 * @param data
 * @returns NewUser
 */
export const register = async (data: RegisterDTO) => {
  const { email, password } = data;

  // Check if Email Exists
  const isEmailExist = await findUserByEmail(email);

  if (isEmailExist) throw new Error("Email already exists");

  //Hash Password
  const hash = await hashPassword(password);

  //Create New User
  const newUser = await createUser(email, hash);

  return newUser;
};

/**
 * Use for logging in
 * @param data
 * @returns
 */
export const login = async (data: LoginDTO) => {
  const { email, password } = data;

  //Check userif exist
  const user = await findUserByEmail(email);
  if (!user) throw new Error("Invalid email or password");

  //Check password if match
  const isPasswordMatch = await comparePassword(password, user.password);
  if (!isPasswordMatch) throw new Error("Invalid email or password");

  return {
    id: user.id,
    email: user.email,
  };
};

export const refresh = async (token: string) => {
  const decoded = verifyRefreshToken(token) as TokenPayload;
  const { email } = decoded;
  const user = await findUserByEmail(email);

  if (!user) throw new Error("Invalid Token!");

  return {
    id: user.id,
    email: user.email,
  };
};

export const getCurrent = async (email: string) => {
  const user = await findUserByEmail(email);

  if (!user) throw new Error("Invalid Token!");

  return {
    id: user.id,
    email: user.email,
  };
};

export const logout = async (token: string) => {
  const decoded = verifyRefreshToken(token) as TokenPayload;
  const { email } = decoded;
  const user = await findUserByEmail(email);

  if (!user) throw new Error("Invalid Token!");

  return true;
};

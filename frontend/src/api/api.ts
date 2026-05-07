import type { LoginFormData } from "../types/authTypes";
import api from "./axios";

export const loginUser = async (data: LoginFormData) => {
  const res = await api.post("/auth/login", data);
  return res.data;
};

export const logoutUser = async () => {
    const res = await api.post("/auth/logout");
    return res.data;
}

export const refresh = async () => {
  const res = await api.post("/auth/refresh");
  return res.data;
};

export const getCurrent = async (token: string) => {
  const res = await api.get("/auth/me", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};

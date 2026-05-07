import { z } from "zod";

export const RegisterSchema = z.object({
  email: z.email("Invallid Email"),
  password: z.string().min(8, "Password must be atleast 8"),
});

export type RegisterSchema = z.infer<typeof RegisterSchema>;

export const LoginSchema = z.object({
  email: z.email("Invallid Email"),
  password: z.string().min(8, "Password must be atleast 8"),
});

export type LoginSchema = z.infer<typeof LoginSchema>;

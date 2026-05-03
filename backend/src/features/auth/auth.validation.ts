import {z} from "zod";

const RegisterSchema = z.object({
    email: z.email("Invallid Email"),
    password: z.minLength(8,"Password must be atleast 8")
});

export type RegisterSchema = z.infer<typeof RegisterSchema>;

const LoginSchema = z.object({
    email: z.email("Invallid Email"),
    password: z.minLength(8,"Password must be atleast 8")
});

export type LoginSchema = z.infer<typeof LoginSchema>;
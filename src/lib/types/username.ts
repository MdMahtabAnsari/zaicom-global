import {z} from "zod";

export const usernameSchema = z.string().min(3).max(20).regex(/^[a-zA-Z0-9_]+$/, "Username can only contain letters, numbers, and underscores.");

export type Username = z.infer<typeof usernameSchema>;
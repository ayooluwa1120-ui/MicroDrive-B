import { z } from "zod";

export const userSignupSchema = z.object({
    firstName: z.string().trim().min(3),
    lastName: z.string().trim().min(3),
    email: z.email({ pattern: z.regexes.email }),
    password: z.string().trim().min(8, "Password must be atleast 8 characters.")
});
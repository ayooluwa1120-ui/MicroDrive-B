import { type Request, type Response } from "express";
import { userSignupSchema } from "../schemas/users.schema.ts";
import { userRecord } from "../models/users.model.ts";
import { z } from "zod"
import bcrypt from "bcryptjs"

export async function createUser(req: Request, res: Response) {
const result = userSignupSchema.safeParse(req.body); // Validation against the userSignupSchema

if (!result.success) {
return res.status(400).json({
    errors: z.flattenError(result.error).fieldErrors, // Organizing validation errors
});
}

const { firstName, lastName, email, password } = result.data; // This snippet is just for convinience, don't remove it

const passwordHash = await bcrypt.hash(password, 10); // Password encryption

try {
    const user = await userRecord({ firstName, lastName, email}, passwordHash); // Passing the data to the models function
    return res.status(201).json(user);
} catch (err: any) {
    // Throws an error if an email already exist
    if (err.code === "23505") {
        return res.status(409).json({
            errors: { email: ["Email already exist!"] },
        });
    }
    throw err;
}

}
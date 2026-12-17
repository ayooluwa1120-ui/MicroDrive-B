import { type User } from "../aliases/interfaces.ts";
import { neon } from "@neondatabase/serverless";
import "dotenv/config";

const sql = neon(process.env.DATABASE_URL!); // Using the database connection
                                  
export async function userRecord(user: Omit<User, "password">, passwordHash: string /* Replacing the raw password with the encrypted one */)  {
    const { firstName, lastName, email } = user;

    // Passing the data to the database
    const rows = await sql`
    INSERT INTO users (firstname, lastname, email, password)
    VALUES ( ${firstName}, ${lastName}, ${email}, ${passwordHash})
    RETURNING id, firstname, lastname, email`;

    return rows[0];
}
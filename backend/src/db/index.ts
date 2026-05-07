import dotenv from 'dotenv';
import { drizzle } from 'drizzle-orm/node-postgres';
import {Pool} from "pg";

dotenv.config();


const pool = new Pool({
    connectionString: process.env.DATABASE_URL!
})

export const db = drizzle(pool);

export const connectDB = async () => {
    try {
        const client = await pool.connect();
        client.release();
        console.log("Database Connected Successfully");
    }catch(error){
        console.error("Database connection failed:", error);
        process.exit(1);
    }
}

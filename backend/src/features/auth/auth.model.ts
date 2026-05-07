import { db } from "../../db";
import { userTable } from "../../db/schema";

import { eq } from "drizzle-orm";
import { RegisterDTO } from "./auth.types";

/**
 * Find the user using EMAIL
 * @param email
 * @returns User
 */
export const findUserByEmail = async (email: string) => {
    const [user] = await db.select().from(userTable).where(eq(userTable.email, email));
    return user;
};

export const createUser = async (email: string, password: string) => {
  const [newUser] = await db
    .insert(userTable)
    .values({ 
      email: email, 
      password: password 
    })
    .returning({
      id: userTable.id,
      email: userTable.email,
    });
  return newUser;
};

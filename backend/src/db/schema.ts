
import {pgTable,uuid,varchar,timestamp,text} from "drizzle-orm/pg-core";

export const userTable = pgTable("users", {
    id: uuid("id").defaultRandom().primaryKey(),
    email: varchar("email",{length: 100}).notNull().unique(),
    password: text("password").notNull(),
    created_at: timestamp("created_at").defaultNow().notNull(),
});

// export type User = typeof userTable.$inferSelect;
// export type NewUser = typeof userTable.$inferInsert;
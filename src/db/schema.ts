import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core"

export const ownedEl = sqliteTable("ownedEl", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  nameEl: text("nameEl").notNull(),
  quantity: integer("Quantity").default(1),
  used: integer("used").default(0)
})
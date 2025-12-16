import { db } from "./index"
import { ownedEl } from "./schema"
import { eq, desc } from "drizzle-orm"

export function listItems() {
  return db.select().from(ownedEl).orderBy(desc(ownedEl.id)).all()
}

export function addItem(nameEl: string, quantity: number, used: number) {
  const res = db.insert(ownedEl).values({
    nameEl,
    quantity: 1,
    used: 0,

  }).run()

  return { id: Number}
}


export function removeItem(id: number) {
  const res = db.delete(ownedEl).where(eq(ownedEl.id, id)).run()
  return { changes: res.changes }
}

export function setQuantity(id: number, amount: number) {
    if (amount < 0) {
        return {error:"cant be negative"};
    }
    const res = db
    .update(ownedEl)
    .set({
        quantity: amount
    })
    .where(eq(ownedEl.id, id))
    .run()
}

export function itemUsage(id: number, usage: number) {
    const res = db
    .update(ownedEl)
    .set({
        used: usage
    })
    .where(eq(ownedEl.id, id))
    .run()
}
import { Hono } from "hono"
import { listItems, addItem, removeItem, setQuantity, itemUsage } from "./db/queries"

const app = new Hono()

app.get("/", (c) => c.json(listItems()))

app.post("/api/ownedEl", async (c) => {
  const body = await c.req.json().catch(() => null)
  const nameEl = (body?.nameEl ?? "").toString().trim() 
  const quantity = Number(body?.quantity) || 1     // Default to 1 if not provided or invalid
  const used = Number(body?.used) || 0
  if (!nameEl) return c.json({ error: "Name is required" }, 400)

  return c.json(addItem(nameEl, quantity, used), 201)
})

app.patch("/api/ownedEl/quantity/:id", async (c) => {
  const body = await c.req.json().catch(() => null)
  const id = Number(c.req.param("id"))
  const amount = Number(body?.amount)
  if (!Number.isFinite(id)) return c.json({ error: "bad id" }, 400)

  const res = setQuantity(id, amount)

  return c.json({ ok: true })
})

app.patch("/api/ownedEl/usage/:id", async (c) => {
    const id = Number(c.req.param("id"))
    const body = await c.req.json().catch(() => null)
    const usage = Number(body?.usage)

    if (!Number.isFinite(id) || !Number.isFinite(usage) || usage < 0) {
        return c.json({ error: "Invalid ID or usage amount" }, 400)
    }

    // Call the itemUsage function
    const res = itemUsage(id, usage)

    return c.json({ ok: true })
})

app.delete("/api/ownedEl/:id", (c) => {
  const id = Number(c.req.param("id"))
  if (!Number.isFinite(id)) return c.json({ error: "bad id" }, 400)

  const res = removeItem(id)
  if (res.changes === 0) return c.json({ error: "not found" }, 404)

  return c.json({ ok: true })
})

const port = Number(process.env.PORT) || 3000

export default {
  port,
  fetch: app.fetch,
}
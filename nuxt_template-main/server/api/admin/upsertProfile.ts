import { serverSupabaseClient } from "#supabase/server"
import { defineEventHandler, readBody } from "h3"

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const supabase = await serverSupabaseClient(event)
  await supabase.from("profiles").upsert({ id: body.id, email: body.email }, { onConflict: "id" })
  return { success: true }
})

import { serverSupabaseClient } from "#supabase/server"
import { defineEventHandler, readBody, createError } from "h3"

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  if (!body?.message) throw createError({ statusCode: 400, statusMessage: "Missing message" })

  const supabase = await serverSupabaseClient(event)
  const { error } = await supabase.from("form_data").insert({
    message: body.message,
    user_id: body.userId ?? null,
    photo_path: body.photoPath ?? null,
    photo_public_url: body.photoPublicUrl ?? null
  })

  if (error) throw createError({ statusCode: 500, statusMessage: error.message })
  return { success: true }
})

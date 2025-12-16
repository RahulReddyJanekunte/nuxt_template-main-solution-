import { serverSupabaseClient } from "#supabase/server"
import { defineEventHandler, readBody, createError } from "h3"

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { fileName, fileBase64, contentType } = body
  if (!fileName || !fileBase64) throw createError({ statusCode: 400, statusMessage: "Missing file data" })

  const supabase = await serverSupabaseClient(event)
  const buffer = Buffer.from(fileBase64, "base64")
  const path = `${Date.now()}_${fileName}`

  const { error: uploadError } = await supabase.storage.from("photos").upload(path, buffer, {
    contentType: contentType ?? "image/jpeg",
    upsert: false
  })

  if (uploadError) throw createError({ statusCode: 500, statusMessage: uploadError.message })

  const { data } = supabase.storage.from("photos").getPublicUrl(path)
  return { publicUrl: data.publicUrl, path }
})

import { serverSupabaseClient } from "#supabase/server"

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const client = await serverSupabaseClient(event)

  const user = await client.auth.getUser()
  if (!user.data.user) {
    throw createError({ statusCode: 401, statusMessage: "Unauthorized" })
  }

  // Get profile role
  const { data: profile } = await client
    .from("profiles")
    .select("role")
    .eq("id", user.data.user.id)
    .single()

  // Allow:
  // Admin → delete anything
  // Basic → only own data
  const { data: target } = await client
    .from("form_data")
    .select("user_id, photo_path")
    .eq("id", body.id)
    .single()

  if (!target) throw createError({ statusCode: 404, statusMessage: "Not found" })

  if (profile?.role !== "admin" && target.user_id !== user.data.user.id) {
    throw createError({ statusCode: 403, statusMessage: "Forbidden" })
  }

  // Delete Photo if exists
  if (target.photo_path) {
    await client.storage.from("photos").remove([target.photo_path])
  }

  // Delete DB row
  await client.from("form_data").delete().eq("id", body.id)

  return { success: true }
})

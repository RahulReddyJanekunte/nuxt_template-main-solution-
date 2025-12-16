import { serverSupabaseServiceRole } from "#supabase/server"

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  const supabase = serverSupabaseServiceRole(event)

  const { error } = await supabase
    .from("profiles")
    .update({ banned: body.ban })
    .eq("id", body.userId)

  if (error) {
    throw createError({
      statusCode: 500,
      statusMessage: error.message,
    })
  }

  return { success: true }
})

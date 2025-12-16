import { serverSupabaseServiceRole } from "#supabase/server"

export default defineEventHandler(async () => {
  const supabase = serverSupabaseServiceRole()

  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .order("created_at", { ascending: false })

  if (error) {
    throw createError({
      statusCode: 500,
      statusMessage: error.message,
    })
  }

  return data
})

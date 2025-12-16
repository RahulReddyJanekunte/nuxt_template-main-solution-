import { serverSupabaseServiceRole } from "#supabase/server"

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  const email = body.email
  const password = body.password
  const role = body.role || "basic"

  // ✅ USE SERVICE ROLE CLIENT
  const supabase = serverSupabaseServiceRole(event)

  // ✅ CREATE AUTH USER
  const { data, error } = await supabase.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
  })

  if (error || !data.user) {
    throw createError({
      statusCode: 500,
      statusMessage: error?.message || "Failed to create auth user",
    })
  }

  const userId = data.user.id

  // ✅ INSERT PROFILE WITH ROLE
  const { error: profileError } = await supabase.from("profiles").insert({
    id: userId,
    email,
    role,
    banned: false,
  })

  if (profileError) {
    throw createError({
      statusCode: 500,
      statusMessage: profileError.message,
    })
  }

  return { success: true }
})

import { serverSupabaseClient } from "#supabase/server"
import { defineEventHandler, readBody, createError } from "h3"

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const table = body?.table ?? "form_data"
  const supabase = await serverSupabaseClient(event)

  if (table === "form_data") {
    const authRes = await supabase.auth.getUser()
    const uid = authRes?.data?.user?.id ?? null
    if (!uid) return []

    const { data: profile } = await supabase.from("profiles").select("role,banned").eq("id", uid).maybeSingle()
    if (profile?.banned) throw createError({ statusCode: 403, statusMessage: "User banned" })

    if (profile?.role === "admin") {
      const { data, error } = await sup
      abase.from("form_data").select("*").order("created_at", { ascending: false })
      if (error) throw createError({ statusCode: 500, statusMessage: error.message })
      return data
    } else {
      const { data, error } = await supabase.from("form_data").select("*").eq("user_id", uid).order("created_at", { ascending: false })
      if (error) throw createError({ statusCode: 500, statusMessage: error.message })
      return data
    }
  } else {
    const { data, error } = await supabase.from(table).select("*")
    if (error) throw createError({ statusCode: 500, statusMessage: error.message })
    return data
  }
})

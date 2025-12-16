export default defineNuxtRouteMiddleware(async (to) => {
  const user = useSupabaseUser()
  // allow access to login
  if (!user.value && to.path !== "/login") {
    return navigateTo("/login")
  }

  // if logged in, check ban status (non-blocking)
  if (user.value) {
    const supabase = useSupabaseClient()
    const { data: profile } = await supabase.from("profiles").select("banned").eq("id", user.value.id).single().maybeSingle()
    if (profile?.banned) {
      await useSupabaseClient().auth.signOut()
      return navigateTo("/login")
    }
  }
})

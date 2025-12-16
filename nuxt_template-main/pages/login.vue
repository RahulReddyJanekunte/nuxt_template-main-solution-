<script setup lang="ts">
const supabase = useSupabaseClient()
const email = ref("")
const password = ref("")
const err = ref("")

async function login() {
  err.value = ""
  if (!email.value || !password.value) { err.value = "Email & password required"; return }
  const { error } = await supabase.auth.signInWithPassword({ email: email.value, password: password.value })
  if (error) { err.value = error.message; return }
  // upsert profile server-side to ensure role exists
  const u = (await supabase.auth.getUser()).data.user
  if (u) await $fetch("/api/admin/upsertProfile", { method: "POST", body: { id: u.id, email: u.email } })
  // redirect to index
  navigateTo("/")
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center">
    <div class="p-6 border rounded shadow">
      <h2 class="text-2xl font-bold mb-4">Login</h2>
      <input v-model="email" placeholder="Email" class="border p-2 mb-2 w-80" />
      <input v-model="password" type="password" placeholder="Password" class="border p-2 mb-4 w-80" />
      <button class="bg-blue-600 text-white px-4 py-2" @click="login">Login</button>
      <p class="text-red-500 mt-2">{{ err }}</p>
    </div>
  </div>
</template>

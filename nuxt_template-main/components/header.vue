<template>
  <div class="flex justify-between items-center p-4">
    <div class="text-xl font-bold">My App</div>
    <div class="flex gap-4">
      <button @click="$router.push('/')">Home</button>
      <button @click="$router.push('/addData')">Add</button>
      <button @click="$router.push('/admin')">Admin</button>
      <button @click="signOut">Logout</button>
    </div>
  </div>
</template>

<script setup lang="ts">
const supabase = useSupabaseClient()
async function signOut() {
  await supabase.auth.signOut()
  location.href = "/login"
}
</script>

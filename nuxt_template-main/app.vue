<script setup lang="ts">
const user = useSupabaseUser()
watch(user, async (u) => {
  if (!u) return
  await $fetch("/api/admin/upsertProfile", { method: "POST", body: { id: u.id, email: u.email } })
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

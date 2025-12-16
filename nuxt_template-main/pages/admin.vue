<script setup lang="ts">
const users = ref<any[]>([])
const email = ref("")
const password = ref("password123")
const role = ref("basic")

async function loadUsers() {
  users.value = await $fetch("/api/admin/listUsers") || []
}

async function createUser() {
  if (!email.value || !password.value) {
    alert("Enter all fields")
    return
  }

  try {
    const res = await $fetch("/api/admin/createUser", {
      method: "POST",
      body: {
        email: email.value,
        password: password.value,
        role: role.value
      }
    })

    // ✅ Reset form only if success
    email.value = ""
    password.value = "password123"
    role.value = "basic"

    // ✅ Reload users after creation
    await loadUsers()

    alert("User created successfully ✅")
  } catch (error: any) {
    console.error("Create user failed:", error)
    alert(error?.data?.message || "Failed to create user")
  }
}


async function toggleBan(u: any) {
  await $fetch("/api/admin/banUser", { method: "POST", body: { userId: u.id, ban: !u.banned } })
  await loadUsers()
}

onMounted(loadUsers)
</script>

<template>
  <Header />
  <div class="p-6">
    <h2 class="text-2xl mb-4">Admin Panel</h2>

    <div class="mb-6">
      <h3>Create user</h3>
      <input v-model="email" placeholder="Email" class="border p-2 mr-2" />
      <select v-model="role" class="border p-2 mr-2">
        <option value="basic">basic</option>
        <option value="admin">admin</option>
      </select>
      <button @click="createUser" class="bg-blue-600 text-white px-3 py-1">Create</button>
    </div>

    <div>
      <h3>Users</h3>
      <div v-for="u in users" :key="u.id" class="border p-2 mb-2">
        <div>{{ u.email }} — {{ u.role }} — banned: {{ u.banned }}</div>
        <button @click="toggleBan(u)" class="bg-red-600 text-white px-2 py-1 mt-2">Toggle Ban</button>
      </div>
    </div>
  </div>
</template>

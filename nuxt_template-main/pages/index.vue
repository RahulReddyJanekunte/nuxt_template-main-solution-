<script setup lang="ts">
const dataReference = ref<any[]>([])

async function loadData() {
  dataReference.value =
    (await $fetch("/api/fetchData", {
      method: "POST",
      body: { table: "form_data" },
    })) || []
}

async function deleteItem(id: string) {
  if (!confirm("Delete this item?")) return
  await $fetch("/api/deleteData", {
    method: "POST",
    body: { id },
  })
  await loadData()
}

onMounted(loadData)
</script>

<template>
  <Header />
  <div class="p-6">
    <h2 class="text-2xl font-bold mb-4">Your uploads</h2>

    <div v-for="item in dataReference" :key="item.id" class="border p-3 mb-2">
      <p>{{ item.message }}</p>

      <div v-if="item.photo_public_url">
        <img :src="item.photo_public_url" class="w-48 mt-2" />
      </div>

      <small class="text-gray-500">{{ item.created_at }}</small>

      <button
        class="bg-red-600 text-white px-3 py-1 mt-2"
        @click="deleteItem(item.id)"
      >
        Delete
      </button>
    </div>
  </div>
</template>

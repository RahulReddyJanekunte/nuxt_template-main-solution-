<script setup lang="ts">
const user = useSupabaseUser()
const formState = reactive({ message: "", file: null as File | null })
const loading = ref(false)

function onFile(e: Event) {
  const t = e.target as HTMLInputElement
  formState.file = t.files?.[0] ?? null
}

async function submitForm() {
  if (!formState.message) return alert("Enter message")
  loading.value = true

  let photoPath = null
  let photoPublicUrl = null

  if (formState.file) {
    const reader = new FileReader()
    const b64 = await new Promise<string>((res, rej) => {
      reader.onload = () => res((reader.result as string).split(",")[1])
      reader.onerror = rej
      reader.readAsDataURL(formState.file as File)
    })
    const uploadRes: any = await $fetch("/api/uploadPhoto", {
      method: "POST",
      body: { fileName: formState.file.name, fileBase64: b64, contentType: formState.file.type }
    })
    photoPath = uploadRes.path
    photoPublicUrl = uploadRes.publicUrl
  }

  await $fetch("/api/postData", {
    method: "POST",
    body: { message: formState.message, userId: user.value?.id, photoPath, photoPublicUrl }
  })

  formState.message = ""
  formState.file = null
  loading.value = false
  navigateTo("/")
}
</script>

<template>
  <Header />
  <div class="p-6">
    <h2 class="text-2xl mb-4">Add Data</h2>
    <input v-model="formState.message" placeholder="Message" class="border p-2 w-full mb-2" />
    <input type="file" @change="onFile" class="mb-2" />
    <button class="bg-green-600 text-white px-4 py-2" @click="submitForm">Submit</button>
  </div>
</template>

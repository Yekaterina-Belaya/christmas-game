<script setup lang="ts">
const config = useRuntimeConfig()

useHead({
  link: [
    {
      key: 'favicon',
      rel: 'icon',
      type: 'image/svg+xml',
      href: `${config.app.baseURL}favicon.svg`,
    },
  ],
})
</script>

<template>
  <div>
    <NuxtRouteAnnouncer />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
    <AudioPlayer />
  </div>
</template>

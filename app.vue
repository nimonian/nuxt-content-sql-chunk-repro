<script setup lang="ts">
const { data } = await useAsyncData('home', () =>
  queryCollection('content').path('/').first(),
)
</script>

<template>
  <main>
    <h1>Nuxt Content SQL chunk repro</h1>
    <ContentRenderer v-if="data" :value="data" />
    <p v-else>No content loaded.</p>
  </main>
</template>

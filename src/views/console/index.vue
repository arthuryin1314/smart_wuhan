<script setup>
import { storeToRefs } from 'pinia'
import { mapInstanceStore } from '@/stores/map.js'
import { watch } from 'vue'

const mapStore = mapInstanceStore()
const { mapInstance } = storeToRefs(mapStore)

watch(
  mapInstance,
  (map) => {
    if (!map) return

    map.stop()
    map.flyTo({
      center: [114.298, 30.52],
      zoom: 10,
      speed: 0.5,
    })
  },
  { immediate: true },
)
</script>
<template>
    <div></div>
</template>
<style scoped></style>

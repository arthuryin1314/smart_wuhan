<script setup>
import { onBeforeUnmount, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { mapInstanceStore } from '@/stores/map.js'

const mapStore = mapInstanceStore()
const { mapInstance } = storeToRefs(mapStore)
let animationId = null

function startRotate(map) {
  map.setZoom(2)
  map.setFog({
    color: 'rgb(186, 210, 235)',
    'high-color': 'rgb(36, 92, 223)',
    'horizon-blend': 0.02,
    'space-color': 'rgb(11, 11, 25)',
    'star-intensity': 0.6,
  })
  function rotate() {
    const center = map.getCenter()
    center.lng += 0.04
    map.easeTo({ center, duration: 0, easing: (t) => t })
    animationId = requestAnimationFrame(rotate)
  }

  rotate()
}

watch(
  mapInstance,
  (map) => {
    if (!map || animationId) return

    startRotate(map)
  },
  { immediate: true },
)

onBeforeUnmount(() => {
  cancelAnimationFrame(animationId)
  // const map = mapInstance.value
  // if (map) {
  //   map.setFog(null)
  // }
})
</script>

<template>
  <div></div>
</template>

<style scoped></style>

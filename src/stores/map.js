import { markRaw, shallowRef } from 'vue'
import { defineStore } from 'pinia'

export const mapInstanceStore = defineStore('mapInstance', () => {
  const mapInstance = shallowRef(null)

  function setMapInstance(map) {
    mapInstance.value = markRaw(map)
  }

  return { mapInstance, setMapInstance }
})

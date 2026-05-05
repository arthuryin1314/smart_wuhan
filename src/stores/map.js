import { markRaw, shallowRef } from 'vue'
import { defineStore } from 'pinia'

export const mapInstanceStore = defineStore('mapInstance', () => {
  const mapInstance = shallowRef(null)
  const sceneInstance = shallowRef(null)

  function setMapInstance(map) {
    mapInstance.value = markRaw(map)
  }

  function setSceneInstance(scene) {
    sceneInstance.value = markRaw(scene)
  }

  return { mapInstance, setMapInstance, sceneInstance, setSceneInstance }
})

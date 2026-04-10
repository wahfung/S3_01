import { defineStore } from 'pinia'
import { ref } from 'vue'
import * as Cesium from 'cesium'
import type { Viewer } from 'cesium'

export const useCesiumStore = defineStore('cesium', () => {
  const viewer = ref<Viewer | null>(null)
  const isInitialized = ref(false)

  const setViewer = (newViewer: Viewer) => {
    viewer.value = newViewer
    isInitialized.value = true
  }

  const flyTo = (longitude: number, latitude: number, height: number = 5000) => {
    if (viewer.value) {
      viewer.value.camera.flyTo({
        destination: Cesium.Cartesian3.fromDegrees(longitude, latitude, height),
        duration: 2
      })
    }
  }

  return {
    viewer,
    isInitialized,
    setViewer,
    flyTo
  }
})

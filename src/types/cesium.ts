import type * as Cesium from 'cesium'

declare global {
  interface Window {
    Cesium: typeof Cesium
  }
}

export interface CesiumState {
  viewer: Cesium.Viewer | null
  isInitialized: boolean
}

export interface CameraPosition {
  longitude: number
  latitude: number
  height: number
}

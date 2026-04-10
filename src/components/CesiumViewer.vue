<template>
  <div class="cesium-wrapper">
    <div id="cesiumContainer" ref="cesiumContainer"></div>
    <div class="debug-info" v-if="debugInfo">
      <p>{{ debugInfo }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick } from "vue";
import { useCesiumStore } from "@/stores/cesium";

const cesiumContainer = ref<HTMLDivElement | null>(null);
const cesiumStore = useCesiumStore();
const debugInfo = ref<string>("");

let viewer: any = null;
let Cesium: any = null;

const initCesium = async () => {
  try {
    debugInfo.value = "正在加载Cesium...";

    Cesium = await import("cesium");

    debugInfo.value = `Cesium版本: ${Cesium.VERSION}`;
    console.log("Cesium loaded:", Cesium.VERSION);

    if (!cesiumContainer.value) {
      debugInfo.value = "错误: 容器不存在";
      return;
    }

    const rect = cesiumContainer.value.getBoundingClientRect();
    debugInfo.value = `容器尺寸: ${rect.width}x${rect.height}`;
    console.log("容器尺寸:", rect.width, rect.height);

    if (rect.width === 0 || rect.height === 0) {
      debugInfo.value = "错误: 容器尺寸为0，请检查CSS";
      return;
    }

    Cesium.Ion.defaultAccessToken = "";

    viewer = new Cesium.Viewer(cesiumContainer.value, {
      animation: false,
      baseLayerPicker: false,
      fullscreenButton: true,
      vrButton: false,
      geocoder: false,
      homeButton: false,
      infoBox: false,
      sceneModePicker: false,
      selectionIndicator: false,
      timeline: false,
      navigationHelpButton: false,
      navigationInstructionsInitiallyVisible: false,
      scene3DOnly: true,
      shouldAnimate: false,
      terrainProvider: new Cesium.EllipsoidTerrainProvider(),
      imageryProvider: false,
    });

    debugInfo.value = "Viewer创建成功，正在添加影像图层...";

    const imageryLayers = viewer.scene.imageryLayers;
    imageryLayers.removeAll();

    imageryLayers.addImageryProvider(
      new Cesium.OpenStreetMapImageryProvider({
        url: "https://a.tile.openstreetmap.org/",
      }),
    );

    viewer.scene.globe.depthTestAgainstTerrain = false;

    setTimeout(() => {
      viewer.camera.setView({
        destination: Cesium.Cartesian3.fromDegrees(
          116.397228,
          39.9075,
          10000000,
        ),
      });

      debugInfo.value = "";
      cesiumStore.setViewer(viewer);
    }, 500);
  } catch (error: any) {
    console.error("Cesium初始化错误:", error);
    debugInfo.value = `错误: ${error.message}`;
  }
};

onMounted(async () => {
  await nextTick();
  setTimeout(() => {
    initCesium();
  }, 300);
});

onUnmounted(() => {
  if (viewer) {
    viewer.destroy();
    viewer = null;
  }
});
</script>

<style scoped>
.cesium-wrapper {
  width: 100%;
  height: 100%;
  position: relative;
  background: #000;
}

#cesiumContainer {
  width: 100% !important;
  height: 100% !important;
  overflow: hidden;
  position: absolute;
  top: 0;
  left: 0;
}

.debug-info {
  position: absolute;
  top: 80px;
  left: 10px;
  background: rgba(0, 0, 0, 0.8);
  color: white;
  padding: 10px 15px;
  border-radius: 4px;
  z-index: 9999;
  font-size: 12px;
  max-width: 300px;
}
</style>

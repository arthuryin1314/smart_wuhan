<script setup>
import mapboxgl from 'mapbox-gl'
import 'mapbox-gl/dist/mapbox-gl.css'
import { onMounted } from 'vue'
import { mapInstanceStore } from '@/stores/map.js'
mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN

const mapStore = mapInstanceStore()

function initMap() {
  const map = new mapboxgl.Map({
    container: 'map',
    style: 'mapbox://styles/mapbox/streets-v12',
    center: [114.298, 30.52],
    zoom: 2,
    attributionControl: false
  })
  const nav = new mapboxgl.NavigationControl({
    showCompass: false
  })
  map.addControl(nav, 'top-right')
  map.addControl(new mapboxgl.GeolocateControl({
    positionOptions: {
      enableHighAccuracy: true
    },
    trackUserLocation: true,
    showUserHeading: true
  }), 'top-right')
  map.addControl(new mapboxgl.FullscreenControl({ container: document.querySelector('body') }), 'top-right')
  const scale = new mapboxgl.ScaleControl({
    maxWidth: 80,
    unit: 'imperial'
  })
  map.addControl(scale, 'bottom-left')

  scale.setUnit('metric')
  map.on('load', () => {
    mapStore.setMapInstance(map)
  })
}

onMounted(() => {
  initMap()
})
</script>

<template>
  <div class="layout-page">
    <div id="map"></div>
    <header id="header">
      <h1>智慧武汉</h1>
    </header>
    <main class="layout-content">
      <router-view></router-view>
    </main>
    <footer id="footer">
      <nav class="footer-nav" aria-label="底部工具栏">
        <RouterLink class="footer-nav__item" to="/rotate">
          <span class="footer-nav__icon">
            <i class="iconfont icon-earth"></i>
          </span>
          <span class="footer-nav__text">自转</span>
        </RouterLink>
        <RouterLink class="footer-nav__item" to="/console">
          <span class="footer-nav__icon">
            <i class="iconfont icon-bijiben"></i>
          </span>
          <span class="footer-nav__text">控制台</span>
        </RouterLink>
        <RouterLink class="footer-nav__item" to="/cityView">
          <span class="footer-nav__icon">
            <i class="iconfont icon-feiji"></i>
          </span>
          <span class="footer-nav__text">城市视图</span>
        </RouterLink>
        <RouterLink class="footer-nav__item" to="/search">
          <span class="footer-nav__icon">
            <i class="iconfont icon-fangdajing"></i>
          </span>
          <span class="footer-nav__text">查询</span>
        </RouterLink>
        <RouterLink class="footer-nav__item" to="/bridge">
          <span class="footer-nav__icon">
            <i class="iconfont icon-qiaoliang"></i>
          </span>
          <span class="footer-nav__text">桥梁</span>
        </RouterLink>
        <RouterLink class="footer-nav__item" to="/measure">
          <span class="footer-nav__icon">
            <i class="iconfont icon-chizi"></i>
          </span>
          <span class="footer-nav__text">测量距离</span>
        </RouterLink>
      </nav>
    </footer>
  </div>
</template>

<style scoped>
.layout-page {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  color: #ecf7ff;
  background: #06121f;
}

#map {
  position: absolute;
  inset: 0;
  z-index: 0;
  height: 100%;
  width: 100%;
}

:deep(.mapboxgl-ctrl-top-right) {
  top: 108px;
  right: 24px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

:deep(.mapboxgl-ctrl-top-right .mapboxgl-ctrl) {
  margin: 0;
}

:deep(.mapboxgl-ctrl-bottom-left) {
  bottom: 118px;
  left: 24px;
}

:deep(.mapboxgl-ctrl-scale) {
  margin: 0;
}

#header {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 92px;
  padding: 0 32px;
  background-image: url('@/assets/bcg-image/header.png');
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
}

#header h1 {
  margin: 0;
  font-size: 34px;
  font-weight: 700;
  line-height: 1;
  color: #f4fbff;
  text-shadow: 0 0 16px rgba(83, 184, 255, 0.82);
}

.layout-content {
  position: relative;
  z-index: 2;
  min-height: calc(100vh - 196px);
  padding: 28px 32px 132px;
  pointer-events: none;
}

#footer {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 10;
  display: flex;
  justify-content: center;
  min-height: 94px;
  padding: 12px 20px 14px;
  overflow: hidden;
  pointer-events: none;
}

#footer::before {
  position: absolute;
  inset: 0;
  z-index: -1;
  content: '';
  background-image: url('@/assets/bcg-image/header.png');
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  transform: rotate(180deg);
}

.footer-nav {
  display: flex;
  gap: 28px;
  align-items: flex-end;
  max-width: 920px;
  pointer-events: auto;
}

.footer-nav__item {
  display: grid;
  grid-template-rows: 48px 24px;
  gap: 7px;
  justify-items: center;
  min-width: 74px;
  color: #f4fbff;
  text-decoration: none;
}

.footer-nav__icon {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  color: #ffffff;
  background: linear-gradient(180deg, #394bc1, #21339e);
  border: 1px solid rgba(170, 197, 255, 0.36);
  border-radius: 50%;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.24),
    0 5px 12px rgba(16, 31, 88, 0.36);
}

.footer-nav__icon .iconfont {
  font-size: 24px;
  line-height: 1;
}

.footer-nav__text {
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
  white-space: nowrap;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.42);
}

.footer-nav__item.router-link-active .footer-nav__icon,
.footer-nav__item:hover .footer-nav__icon {
  background: linear-gradient(180deg, #4c61e6, #2d42bf);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.28),
    0 0 14px rgba(97, 153, 255, 0.62);
}

@media (max-width: 768px) {
  :deep(.mapboxgl-ctrl-top-right) {
    top: 84px;
    right: 12px;
    gap: 8px;
  }

  :deep(.mapboxgl-ctrl-bottom-left) {
    bottom: 104px;
    left: 12px;
  }

  #header {
    height: 72px;
    padding: 0 16px;
  }

  #header h1 {
    font-size: 26px;
  }

  .layout-content {
    min-height: calc(100vh - 166px);
    padding: 20px 16px 124px;
  }

  #footer {
    justify-content: flex-start;
    min-height: 88px;
    padding: 10px 16px 12px;
    overflow-x: auto;
  }

  .footer-nav {
    gap: 22px;
    min-width: max-content;
  }

  .footer-nav__item {
    grid-template-rows: 44px 22px;
    min-width: 68px;
  }

  .footer-nav__icon {
    width: 44px;
    height: 44px;
  }

  .footer-nav__icon .iconfont {
    font-size: 22px;
  }

  .footer-nav__text {
    font-size: 15px;
    line-height: 22px;
  }
}
</style>

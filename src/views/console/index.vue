<script setup>
import { storeToRefs } from 'pinia'
import { mapInstanceStore } from '@/stores/map.js'
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import consoleCard from '@/component/consoleCard.vue'
import { useLeftTop } from './data/people'
import { useLeftBottom } from './data/bus'
import { Column, Pie, Rose } from '@antv/g2plot'
import imgHospital from '@/assets/icons/医院.png'
import imgClinic from '@/assets/icons/门诊.png'
import imgBed from '@/assets/icons/病床.png'
import imgSchool from '@/assets/icons/学校.png'
import imgStudent from '@/assets/icons/学生.png'

const { people_data, people_config, people_pie_config } = useLeftTop()
const { bus_data, bus_config } = useLeftBottom()
const mapStore = mapInstanceStore()
const { mapInstance } = storeToRefs(mapStore)
const peopleChartRef = ref(null)
const busChartRef = ref(null)
const peoplePieChartRef = ref(null)
const hosipitals = [
    { name: '医院30家', src: imgHospital },
    { name: '门诊部300个', src: imgClinic },
    { name: '病床3000张', src: imgBed },
]
const schools = [
    { name: '高校130家', src: imgSchool },
    { name: '在校大学生100万', src: imgStudent },
]
let peopleChart = null
let busChart = null
let peoplePieChart = null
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

onMounted(() => {
  if (peopleChartRef.value) {
    peopleChart = new Column(peopleChartRef.value, {
      ...people_config,
      data: people_data.value,
    })
    peopleChart.render()
  }

  if (busChartRef.value) {
    busChart = new Rose(busChartRef.value, {
      ...bus_config,
      data: bus_data,
    })
    busChart.render()
  }

  if (peoplePieChartRef.value) {
    peoplePieChart = new Pie(peoplePieChartRef.value, {
      ...people_pie_config,
      data: people_data.value,
    })
    peoplePieChart.render()
  }
})

onBeforeUnmount(() => {
  peopleChart?.destroy()
  busChart?.destroy()
  peoplePieChart?.destroy()
  peopleChart = null
  busChart = null
  peoplePieChart = null
})
</script>
<template>
  <div class="left">
    <consoleCard>
      <template #title>武汉各区出行人口统计</template>
      <template #content>
        <div ref="peopleChartRef" class="people-chart"></div>
      </template>
    </consoleCard>
    <consoleCard>
      <template #title>武汉各区公交线路统计</template>
      <template #content>
        <div ref="busChartRef" class="people-chart"></div>
      </template>
    </consoleCard>
  </div>
  <div class="right">
    <consoleCard>
      <template #title>武汉各区出行人口占比</template>
      <template #content>
        <div ref="peoplePieChartRef" class="people-chart"></div>
      </template>
    </consoleCard>
    <consoleCard>
       <template #title>武汉三甲医院</template>
            <template #content>
                <div class="hospital-box">
                    <div class="hospital-item" v-for="item in hosipitals" :key="item.name">
                        <div class="hospital-img">
                            <img :src="item.src" />
                        </div>
                        <div class="hospital-title">{{ item.name }}</div>
                    </div>
                </div>
            </template>
    </consoleCard>
    <consoleCard>
       <template #title>武汉高校学生统计</template>
            <template #content>
                <div class="school-box">
                    <div class="school-item" v-for="item in schools" :key="item.name">
                        <div class="school-img">
                            <img :src="item.src" />
                        </div>
                        <div class="school-title">{{ item.name }}</div>
                    </div>
                </div>
            </template>
    </consoleCard>
  </div>
</template>

<style scoped>
.people-chart {
  width: 100%;
  height: 100%;
  min-height: 220px;
}

.left,
.right {
  position: fixed;
  top: 116px;
  bottom: 116px;
  z-index: 6;
  display: flex;
  flex-direction: column;
  gap: 18px;
  width: 350px;
  pointer-events: auto;
}

.left {
  left: 32px;
}

.right {
  right: 67px;
}

.left,
.right {
  overflow-y: auto;
  scrollbar-width: none;
}

.left :deep(.console-card),
.right :deep(.console-card) {
  flex: 0 0 auto;
}

.right :deep(.console-card__content) {
  display: flex;
  align-items: stretch;
}

.hospital-box,
.school-box {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 24px;
  width: 100%;
  height: 100%;
}

.hospital-item,
.school-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.hospital-img,
.school-img {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 72px;
  height: 72px;
}

.hospital-img img,
.school-img img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.hospital-title,
.school-title {
  font-size: 14px;
  font-weight: 600;
  text-align: center;
  color: #c8e0f4;
  line-height: 1.4;
  white-space: nowrap;
}

@media (max-width: 1100px) {
  .left,
  .right {
    position: static;
    width: min(350px, 100%);
    margin-bottom: 18px;
  }
}
</style>

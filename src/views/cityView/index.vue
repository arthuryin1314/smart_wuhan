<script setup>
import { onMounted, ref, watch } from 'vue'
import { mapInstanceStore } from '@/stores/map'
import { storeToRefs } from 'pinia'
import { getRoads } from '@/api/road'
import { LineLayer } from '@antv/l7'
const mapStore = mapInstanceStore()
const { sceneInstance, mapInstance } = storeToRefs(mapStore)
const roadLayer = ref(null)
const isRoadLayerAdded = ref(false)

function addRoadLayer(scene) {
    if (!scene || !roadLayer.value || isRoadLayerAdded.value) return
    scene.addLayer(roadLayer.value)
    isRoadLayerAdded.value = true
}

function collectCoordinates(coordinates, points = []) {
    if (!Array.isArray(coordinates)) return points
    if (typeof coordinates[0] === 'number' && typeof coordinates[1] === 'number') {
        points.push(coordinates)
        return points
    }
    coordinates.forEach((item) => collectCoordinates(item, points))
    return points
}

function fitRoadsBounds(roads) {
    const features = roads?.features ?? []
    const points = features.flatMap((feature) => collectCoordinates(feature.geometry?.coordinates))
    if (!points.length) return

    const lngs = points.map(([lng]) => lng)
    const lats = points.map(([, lat]) => lat)
    mapInstance.value?.fitBounds(
        [
            [Math.min(...lngs), Math.min(...lats)],
            [Math.max(...lngs), Math.max(...lats)],
        ],
        { padding: 40, duration: 800 },
    )
}

watch(mapInstance, (map) => {
    if (!map) return
    map.flyTo({
        center: [114.298, 30.52],
        zoom: 10,
        speed: 0.5,
    })
})
watch(sceneInstance, (scene) => {
    addRoadLayer(scene)
})
onMounted(async () => {
    const response = await getRoads()
    const roads = response.data?.type ? response.data : response.data?.data
    if (!roads) return
    roadLayer.value = new LineLayer().source(roads).shape('line').color('highway', (v) => {
        switch (v) {
            case 'construction':
                return '#FF6B6B'
            case 'cycleway':
                return '#2DD4BF'
            case 'footway':
                return '#FDE68A'
            case 'living_street':
                return '#C084FC'
            case 'motorway':
                return '#E11D48'
            case 'motorway_link':
                return '#FB7185'
            case 'path':
                return '#A7F3D0'
            case 'pedestrian':
                return '#FACC15'
            case 'trunk':
                return '#F97316'
            case 'trunk_link':
                return '#FDBA74'
            case 'primary':
                return '#F59E0B'
            case 'primary_link':
                return '#FCD34D'
            case 'secondary':
                return '#2563EB'
            case 'secondary_link':
                return '#60A5FA'
            case 'service':
                return '#94A3B8'
            case 'steps':
                return '#A855F7'
            case 'tertiary':
                return '#22C55E'
            case 'track':
                return '#84CC16'
            case 'residential':
                return '#38BDF8'
            case 'unclassified':
                return '#CBD5E1'
            default:
                return '#E5E7EB'
        }
    }).animate({
            interval: 1, // 间隔
            duration: 1, // 持续时间，延时
            trailLength: 2, // 流线长度
        })
    addRoadLayer(sceneInstance.value)
    fitRoadsBounds(roads)
    })  
</script>
<template>
    <div></div>
</template>
<style scoped></style>

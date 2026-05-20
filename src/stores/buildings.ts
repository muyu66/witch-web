import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { buildings, type BuildingKey } from '@/config/buildings'

export const useBuildingStore = defineStore('building', () => {
  // 当前选中建筑
  const currBuilding = ref<BuildingKey>('castle')

  // 👉 当前建筑配置
  const currBuildingConfig = computed(() => buildings[currBuilding.value])

  // 👉 当前图片
  const currBuildingImage = computed(() => currBuildingConfig.value.img)

  // 👉 切换建筑
  function switchBuilding(key: BuildingKey) {
    currBuilding.value = key
  }

  return {
    currBuilding,
    currBuildingImage,
    currBuildingConfig,
    switchBuilding,
  }
})

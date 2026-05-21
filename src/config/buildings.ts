// 图片资源
const castle = new URL('@/assets/images/castle.jpg', import.meta.url).href
const witchOffice = new URL('@/assets/images/witch_office.jpg', import.meta.url).href
const farmland = new URL('@/assets/images/farmland.jpg', import.meta.url).href
const townHall = new URL('@/assets/images/town_hall.jpg', import.meta.url).href

// 建筑配置表
export const buildings = {
  castle: {
    name: '城堡',
    img: castle,
    buttons: [],
  },
  witchOffice: {
    name: '女巫联盟',
    img: witchOffice,
    buttons: [
      {
        name: '招募',
        to: '/witch',
      },
      {
        name: '管理',
        to: '/witch',
      },
    ],
  },
  townHall: {
    name: '市政厅',
    img: townHall,
    buttons: [
      {
        name: '颁布政策',
        to: '/town_hall',
      },
      {
        name: '统计簿',
        to: '/town_stats',
      },
    ],
  },
  farmland: {
    name: '农田',
    img: farmland,
    buttons: [
      {
        name: '生产',
        to: '/farmland_produce',
      },
    ],
  },
} as const

export type BuildingKey = keyof typeof buildings
export type BuildingConfig = (typeof buildings)[BuildingKey]

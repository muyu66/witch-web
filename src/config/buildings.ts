// 图片资源
const castle = new URL('@/assets/images/castle.jpg', import.meta.url).href
const witchOffice = new URL('@/assets/images/witch_office.jpg', import.meta.url).href
const farmland = new URL('@/assets/images/farmland.jpg', import.meta.url).href
const townHall = new URL('@/assets/images/town_hall.jpg', import.meta.url).href
const building = new URL('@/assets/images/building.jpg', import.meta.url).href
const study = new URL('@/assets/images/study.jpg', import.meta.url).href
const army = new URL('@/assets/images/army.jpg', import.meta.url).href
const goods = new URL('@/assets/images/goods.jpg', import.meta.url).href
const factory = new URL('@/assets/images/factory.jpg', import.meta.url).href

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
  buildings: {
    name: '建筑',
    img: building,
    buttons: [
      {
        name: '建造',
        to: '/farmland_produce',
      },
      {
        name: '管理',
        to: '/building_manager',
      },
    ],
  },
  study: {
    name: '书房',
    img: study,
    buttons: [
      {
        name: '回忆科技',
        to: '/study_tech',
      },
    ],
  },
  army: {
    name: '军队',
    img: army,
    buttons: [
      {
        name: '军队编成',
        to: '/army_manager',
      },
    ],
  },
  goods: {
    name: '物资',
    img: goods,
    buttons: [
      {
        name: '仓库',
        to: '/goods_manager',
      },
      {
        name: '商队',
        to: '/transport',
      },
      {
        name: '贸易协定',
        to: '/trade',
      },
    ],
  },
  factory: {
    name: '工厂',
    img: factory,
    buttons: [
      {
        name: '生产',
        to: '/factory',
      },
    ],
  },
} as const

export type BuildingKey = keyof typeof buildings
export type BuildingConfig = (typeof buildings)[BuildingKey]

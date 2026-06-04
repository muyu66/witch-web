import { createRouter, createWebHistory } from 'vue-router'
import MainView from '../views/MainView.vue'
import WitchView from '../views/WitchView.vue'
import FarmlandProduceView from '@/views/FarmlandProduceView.vue'
import FightView from '@/views/FightView.vue'
import TownHallView from '@/views/TownHallView.vue'
import TownStatsView from '@/views/TownStatsView.vue'
import ChatView from '@/views/ChatView.vue'
import BuildingManagerView from '@/views/BuildingManagerView.vue'
import StudyTechView from '@/views/StudyTechView.vue'
import ArmyManagerView from '@/views/ArmyManagerView.vue'
import GoodsManagerView from '@/views/GoodsManagerView.vue'
import TradeView from '@/views/TradeView.vue'
import TransportView from '@/views/TransportView.vue'
import FactoryView from '@/views/FactoryView.vue'
import MeetingView from '@/views/MeetingView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'main',
      component: MainView,
    },
    {
      path: '/witch',
      name: 'witch',
      component: WitchView,
    },
    {
      path: '/farmland_produce',
      name: 'farmland_produce',
      component: FarmlandProduceView,
    },
    {
      path: '/fight',
      name: 'fight',
      component: FightView,
    },
    {
      path: '/town_hall',
      name: 'town_hall',
      component: TownHallView,
    },
    {
      path: '/town_stats',
      name: 'town_stats',
      component: TownStatsView,
    },
    {
      path: '/chat',
      name: 'chat',
      component: ChatView,
    },
    {
      path: '/building_manager',
      name: 'building_manager',
      component: BuildingManagerView,
    },
    {
      path: '/study_tech',
      name: 'study_tech',
      component: StudyTechView,
    },
    {
      path: '/army_manager',
      name: 'army_manager',
      component: ArmyManagerView,
    },
    {
      path: '/goods_manager',
      name: 'goods_manager',
      component: GoodsManagerView,
    },
    {
      path: '/trade',
      name: 'trade',
      component: TradeView,
    },
    {
      path: '/transport',
      name: 'transport',
      component: TransportView,
    },
    {
      path: '/factory',
      name: 'factory',
      component: FactoryView,
    },
    {
      path: '/meeting',
      name: 'meeting',
      component: MeetingView,
    },
  ],
})

export default router

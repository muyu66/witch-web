import { createRouter, createWebHistory } from 'vue-router'
import MainView from '../views/MainView.vue'
import WitchView from '../views/WitchView.vue'
import FarmlandProduceView from '@/views/FarmlandProduceView.vue'
import FightView from '@/views/FightView.vue'
import TownHallView from '@/views/TownHallView.vue'
import TownStatsView from '@/views/TownStatsView.vue'
import ChatView from '@/views/ChatView.vue'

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
  ],
})

export default router

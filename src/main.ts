import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
// 1. 引入你需要的组件
import {
  Button,
  NavBar,
  Grid,
  GridItem,
  Image,
  NoticeBar,
  Card,
  Col,
  Row,
  Image as VanImage,
  Icon,
  FloatingPanel,
  Badge,
  List,
  Cell,
  CellGroup,
  Collapse,
  CollapseItem,
  Popover,
  Slider,
  Stepper,
  ActionSheet,
  Divider,
  Barrage,
  Progress,
  FloatingBubble,
  DropdownMenu,
  DropdownItem,
  Switch,
  Overlay,
  Dialog,
  Popup,
  Tab,
  Tabs,
  Checkbox,
  CheckboxGroup,
  Field,
  Tag,
} from 'vant'
// 2. 引入组件样式
import 'vant/lib/index.css'

const pinia = createPinia()
const app = createApp(App)

app.use(pinia)
app.use(router)

// 注册UI组件
app.use(Button)
app.use(NavBar)
app.use(Grid)
app.use(GridItem)
app.use(Image)
app.use(NoticeBar)
app.use(Card)
app.use(Col)
app.use(Row)
app.use(VanImage)
app.use(Icon)
app.use(FloatingPanel)
app.use(Badge)
app.use(List)
app.use(Cell)
app.use(CellGroup)
app.use(Collapse)
app.use(CollapseItem)
app.use(Popover)
app.use(Slider)
app.use(Stepper)
app.use(ActionSheet)
app.use(Divider)
app.use(Barrage)
app.use(Progress)
app.use(FloatingBubble)
app.use(DropdownMenu)
app.use(DropdownItem)
app.use(Switch)
app.use(Overlay)
app.use(Dialog)
app.use(Popup)
app.use(Tab)
app.use(Tabs)
app.use(Checkbox)
app.use(CheckboxGroup)
app.use(Field)
app.use(Tag)

app.mount('#app')

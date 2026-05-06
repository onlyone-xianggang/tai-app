import App from './App'

// #ifndef VUE3
import Vue from 'vue'

import ViewUIPlus from 'view-ui-plus'
import router from './router'
import store from './store'
import 'view-ui-plus/dist/styles/viewuiplus.css'

import './uni.promisify.adaptor'

Vue.config.productionTip = false
App.mpType = 'app'
const app = new Vue({
  ...App
})
app.$mount()
  .use(store)
  .use(router)
  .use(ViewUIPlus)
// #endif


// #ifdef VUE3
import { createSSRApp } from 'vue'
// import uviewPlus, { setConfig } from 'uview-plus'
import uviewPlus from '@/uni_modules/uview-plus'
// 页面左右移动动画效果组件
import animationLeftOrRight from './components/animation-left-or-right.vue'

export function createApp() {
  const app = createSSRApp(App)
  app.component('animation-left-or-right', animationLeftOrRight)
    app.use(uviewPlus)
  // app.use(store) 
  // 	.use(uviewPlus, () => {
  // 		return {
  // 			options: { 
  // 				config: { 
  // 					unit: 'rpx'
  // 				}
  // 			}
  // 		}
  // 	})
  return {
    app
  }
}
// #endif
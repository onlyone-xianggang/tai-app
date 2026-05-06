<template>
  <view class="foot-tab" >
	
	<!-- My name is foot tab background img. -->
	<image
	  class="tabBAC"
	  src="/static/tab_background.gif"
	  />
	
	<!-- This is the tab list. -->
	<view class="tab-list" >
	  <view
	    class="tab-list-evrey-one"
		v-for="item in tabList"
		key="item.id"
		@click="selectTab(item)"
	    >
		<image
		  class="tab-list-evrey-one-img"
		  :src="item.img"
		  />
		<view class="tab-list-evrey-one-text" >
		  {{item.name}}
		</view>
	  </view>
	</view>
	
  </view>
</template>

<script setup >

import {
  ref,
  defineEmits
} from 'vue'
import UTL from '../public/index.js'

// two preset menu
const prefix1 = '../static/first-tab-list-img/icon_'
const prefix2 = '../static/the-second-tab-list-img/icon_'
const menu1 = [ // befor logging in
  {
    id: 0,
	name: 'Trang Chủ',
	img: prefix1 + 'TrangChu.png',
	component: ''
  },
  {
	id: 1,
	name: 'Khuyến Mãi',
	img: prefix1 + 'KhuyenMai.png',
	component: ''
  },
  {
	id: 2,
	name: 'Tải APP',
	img: prefix1 + 'TaiAPP.png',
	component: ''
  },
  {
	id: 3,
	name: 'CSKH',
	img: prefix1 + 'CSKH.png',
	component: ''
  },
  {
	id: 4,
	name: 'Chơi Thử',
	img: prefix1 + 'ChoiThu.png',
	component: ''
  }
]

const menu2 = [ // after logging in
  {
    id: 0,
	name: 'Trang Chủ',
	img: prefix2 + 'TrangChu.png',
	component: ''
  },
  {
	id: 1,
	name: 'Khuyến Mãi',
	img: prefix2 + 'KhuyenMai.png',
	component: ''
  },
  {
	id: 2,
	name: 'Sinh Lời',
	img: prefix2 + 'SinhLoi.png',
	component: ''
  },
  {
	id: 3,
	name: 'CSKH',
	img: prefix2 + 'CSKH.png',
	component: ''
  },
  {
	id: 4,
	name: 'Tôi',
	img: prefix2 + 'Toi.png',
	component: ''
  }
]

// click befor logging in
const clickBeforLoggingIn = [
  prefix1 + 'TrangChu1.png',
  prefix1 + 'KhuyenMai1.png',
  prefix1 + 'TaiAPP.png',
  prefix1 + 'CSKH.png',
  prefix1 + 'ChoiThu.png'
]

// click after logging in
const clickAfterLonggingIn = [
  prefix2 + 'TrangChu1.png',
  prefix2 + 'KhuyenMai1.png',
  prefix2 + 'TaiAPP.png',
  prefix2 + 'CSKH.png',
  prefix2 + 'ChoiThu.png'
]

let tabList = ref(menu2)

// logging in page execut this is
tabList.value[0].img = clickBeforLoggingIn[0]

// export date
const emit = defineEmits(['clickTabData'])

// click tab
const selectTab = (val) => {
  // console.log(val, 'what clicking get ?')
  emit('clickTabData', val)
  
  // is logging in ?
  // let isLonggingIn = ----
  
  // only the firit one and secrond ones
  if(val.id <= 1) {
	tabList.value = UTL.deepClone(menu1)
    tabList.value[val.id].img = clickBeforLoggingIn[val.id]
  }
  
}
// const imgPathStrin = '../static/swiper-imgs/swiper-'
// imgPathStrin + '2026.png',
// imgPathStrin + '68k.png',
// imgPathStrin + 'VIP.png'
</script>

<style scoped >
.foot-tab{
  width: 100%;
  height: 123.072rpx;
  box-shadow: 9.615rpx 9.615rpx 19.23rpx #ccc;
  position: absolute;
  box-sizing: border-box;
  bottom: 0;
  left: 0;
}
.tabBAC{
  width: 100%;
  height: 100%;
  position: absolute;
}
.tab-list{
  width: 100%;
  height: 100%;
  position: absolute;
  border: 1.923px solid red;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 23.076rpx 23.845rpx;
  box-sizing: border-box;
}
.tab-list-evrey-one{
  flex: 1;
  height: 83.842rpx;
  /* border: 1px solid red; */
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
.tab-list-evrey-one-img{
  width: 51.921rpx;
  height: 51.921rpx;
}
.tab-list-evrey-one-text{
  width: 100%;
  height: 31.9218rpx;
  font-size: 23.076rpx;
  text-align: center;
  /* border: 1px solid red; */
  white-space: nowrap;
}
</style>
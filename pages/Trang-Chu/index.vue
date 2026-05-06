<template>

  <!-- 调用左右移动动画效果组件 -->
  <animation-left-or-right>
	<view>
	  <!-- is Trang Chu? -->
	  <view class="trang-chu-head" >
	    <image src="../../static/tab_background.gif" />
	  </view>
	  
	  <!-- si contents -->
	  <view class="body" >
		  
	    <!-- contnets -->
	    <view class="body-y-auto" >
			
	      <!-- this is swiper -->
	      <swiper-vue />
		  
	      <!-- this is marquee -->
	  	  <marquee-vue />
		  
		  <!-- logging in and logging out and tab list -->
		  <view class="trang-chu-tablist" id="trang-chu-tablist" :class="{ sticky: isSticky }">
			
			<!-- befor logging in -->
			<view
			  class="befor-logging-in-style"
			  v-if="!loggingStatus"
			  >
			  
			  <!-- left contents -->
			  <view class="trang-chu-tablist-left" >
			    <view
			      class="logging-in"
				  @click="loggingIn()"
			      >
			      Đăng Nhập
			    </view>
			    <view
			      class="to-register"
			      >
			      Đăng Ký
			    </view>
			  </view>
			  
			  <!-- right contents -->
			  <view class="trang-chu-tablist-right" >
			    <view
				  class="trang-chu-tablist-right-menu"
				  v-for="item in rightMenu"
				  :key="item.id"
				  @click="clickMenu(item)"
				  >
				  <image
				    class="trang-chu-tablist-right-menu-icon"
					:src="item.icon"
					/>
				  <view class="trang-chu-tablist-right-menu-text" >
				    {{item.name}}
				  </view>
				</view>
			  </view>
			  
			</view>
			
			<!-- after logging in -->
			<view
			  class="after-logging-in-style"
			  v-if="loggingStatus"
			  >
			  <!-- left contents -->
			  <view class="trang-chu-tablist-left" >
			    <view>
			  	  this is after logging in !
			    </view>
			  </view>
			  
			  <!-- right contents -->
			  <view class="trang-chu-tablist-right" >
			    right contents
			  </view>
			</view>
			
		  </view>
		  
		  <!-- this is contents -->
		  <view class="trang-chu-contents" >
			<!-- left menus -->
			<view class="left-menus" >
			  <view
			    class="left-menus-evrey-one"
				v-for="item in leftMenusList"
				:kekey="item.id"
				:style="{height: item.height + 'rpx'}"
				>
				<image
			      :src="item.icon"
				  class="left-menus-list-icon"
				  :style="{
					width: item.iconwidth + 'rpx',
					height: item.iconheight + 'rpx'
				  }"
				  />
				  <!-- :src="item.icon" -->
				<view class="left-menus-list-text" >
				  {{item.name}}
				</view>
			  </view>
			</view>
			
			<!-- right contents data list -->
			<view class="trang-chu-contents-data-list" >
				
			  <!-- tat ca tab list -->
			  <view class="tat-ca-one" >
				  
			    <view class="tat-ca-contents" >
			      <view
			        class="tat-ca-tab-list"
			        v-for="item in tatCaTab"
				    :key="item.id"
				    @click="clickTatCaTab(item)"
			        >
                    <view
				  	  class="tat-ca-tab-list-text"
				  	  :style="{ color: item.id == tatCaTabIndex ? '#FC8B00' : '#171616' }"
				  	  >
				      {{item.name}}
					</view>
			      </view>
				  <view
					class="text-index-active"
					:style="{
					  left: (((textIndexActive.left - tabListWidth) - (textIndexActive.width/4)) * 1.923) + 'rpx',
					  width: (textIndexActive.width * 1.923) + 'rpx'
					}">
				  </view>
				</view>
				
				<!-- HOT... -->
				<view class="tat-ca-tab-list-data" >
					<up-button>111</up-button>
					<u-button>111</u-button>
				  <u-button>按钮</u-button>
				  <up-icon name="photo" color="#666"></up-icon>
				  <up-tag text="标签" plain shape="circle"></up-tag>
				  <up-tag text="标签" type="warning" shape="circle"></up-tag>
				</view>
			  </view>
			  
			</view>
		  </view>
		  
	    </view>
	    
	  </view>
	</view>
  </animation-left-or-right>

</template>

<script setup >
import {
  loggingStatus,
  rightMenu,
  leftMenusList,
  tatCaTab,
  tatCaOneData
} from './index.js';
import swiperVue from '../../components/swiper.vue';
import marqueeVue from '../../components/marquee.vue';
import API from '../../requet/api';
import UTILS from '../../public/utils';
import Axios from '../../requet/notLoggingInRequest';
import {
  ref,
  getCurrentInstance,
  onMounted,
  computed
} from 'vue';

// 吸顶功能
const isSticky = ref(false)
const checkSticky = () => {
  const query = uni.createSelectorQuery().in(getCurrentInstance())
  query.select('.trang-chu-contents').boundingClientRect(rect => {
    if (rect) {
      const distance = rect.top - 89.856
      isSticky.value = distance >= -50 && distance <= 50
    }
  }).exec()
}

// logging in requet function
const loggingIn = () => {
  let loggingURL = API.trangChuInterface.allData
  console.log(loggingURL, 'loggingURL')
  console.log(Axios, 'look look what is ?')
  Axios(loggingURL, data => {
    console.log(data, 'my want this data .')
  }, 'GET')
}

// click menu ?
const clickMenu = (item) => {
  console.log(item.name)
}

// click tat ca tab list
let tatCaTabIndex = ref(0)
let textIndexActive = ref({})
const clickTatCaTab = (item) => {
  console.log(item)
  tatCaTabIndex.value = item.id
  textIndexActive.value = tabListWidthData.value[item.id]
  // console.log(textIndexActive.value.left, 'looked left?')
}

// pagination
const itemsPerPage = 18
const currentPage = ref(0)
const translateX = ref(0)

const totalPages = computed(() => Math.ceil(tatCaOneData.value.length / itemsPerPage))

const getPageData = (pageIndex) => {
  const start = pageIndex * itemsPerPage
  const end = start + itemsPerPage
  return tatCaOneData.value.slice(start, end)
}

const getCurrentPageData = () => {
  const start = currentPage.value * itemsPerPage
  const end = start + itemsPerPage
  return tatCaOneData.value.slice(start, end)
}

const nextPage = () => {
  if (currentPage.value < totalPages.value - 1) {
    currentPage.value++
    translateX.value = -currentPage.value * 100
  }
}

const prevPage = () => {
  if (currentPage.value > 0) {
    currentPage.value--
    translateX.value = -currentPage.value * 100
  }
}

// 获取元素宽度
const tabListWidthData = ref([])

const getTabTextWidth = () => {
  const query = uni.createSelectorQuery().in(getCurrentInstance())
  query.selectAll('.tat-ca-tab-list-text').boundingClientRect(rects => {
    tabListWidthData.value = rects.map((rect, index) => ({
      id: index,
      left: rect.left,
      width: rect.width
    }))
    // console.log(tabListWidthData.value)
	textIndexActive.value = tabListWidthData.value[0]
  }).exec()
}

// 获取 tat-ca-tab-list 宽度
const tabListWidth = ref(0)
const getTabListWidth = () => {
  const query = uni.createSelectorQuery().in(getCurrentInstance())
  query.select('.tat-ca-tab-list').boundingClientRect(rect => {
    tabListWidth.value = rect.width
    console.log('tat-ca-tab-list 宽度:', rect.width)
  }).exec()
}

onMounted(() => {
  getTabTextWidth()
  getTabListWidth()
  
  // 监听滚动
  const scrollEl = document.querySelector('.body-y-auto')
  if (scrollEl) {
    scrollEl.addEventListener('scroll', checkSticky)
  }
  checkSticky()
})

</script>

<style scoped>
@import './index.css';
</style>

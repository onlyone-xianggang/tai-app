<template>
  <view class="swiper-container">
    <!-- 轮播图主体 -->
    <swiper 
      class="swiper" 
      :indicator-dots="false" 
      :autoplay="autoPlay" 
      :interval="5000" 
      :duration="500"
      :circular="isCircular"
      :current="currentIndex"
      @change="onSwiperChange"
      @animationfinish="onAnimationFinish"
    >
      <swiper-item v-for="(img, index) in imageList" :key="index">
        <view class="swiper-item" @click="handleClick(index)">
          <image 
            class="swiper-img" 
            :src="img" 
            mode="aspectFill" 
            :lazy-load="true"
            @error="onImageError(index)"
          />
        </view>
      </swiper-item>
    </swiper>
    
    <!-- 自定义指示点 -->
    <view class="custom-dots">
      <view 
        v-for="(img, index) in imageList" 
        :key="index" 
        class="dot"
        :class="{ 'active': currentIndex === index }"
        @click="changeSwiper(index)"
      ></view>
    </view>
  </view>
</template>

<script setup>
import { ref, watch } from 'vue'

// 组件参数
const imgPathStrin = '../static/swiper-imgs/swiper-'
const props = defineProps({
  // 图片数组
  imageList: {
    type: Array,
    default: () => [
      imgPathStrin + '2026.png',
      imgPathStrin + '68k.png',
      imgPathStrin + 'VIP.png'
    ]
  },
  // 是否自动播放
  autoPlay: {
    type: Boolean,
    default: true
  },
  // 是否循环播放
  isCircular: {
    type: Boolean,
    default: true
  }
})

// 事件
const emit = defineEmits(['change', 'click'])

// 当前索引
const currentIndex = ref(0)

// 轮播图变化事件
const onSwiperChange = (e) => {
  const { current, source } = e.detail
  
  // 只处理用户手动滑动的情况
  if (source === 'touch') {
    currentIndex.value = current
    emit('change', { 
      currentIndex: current,
      currentNumber: current + 1,
      imgUrl: props.imageList[current],
      source: 'touch'
    })
  }
}

// 动画完成事件
const onAnimationFinish = (e) => {
  const { current, source } = e.detail
  
  // 处理自动播放完成的情况
  if (source === 'autoplay') {
    currentIndex.value = current
    emit('change', { 
      currentIndex: current,
      currentNumber: current + 1,
      imgUrl: props.imageList[current],
      source: 'autoplay'
    })
  }
}

// 图片加载失败
const onImageError = (index) => {
  console.warn(`轮播图第 ${index + 1} 张图片加载失败`)
  // 可以设置默认图片
  // props.imageList[index] = '/static/images/default-banner.png'
}

// 点击轮播图
const handleClick = (index) => {
  emit('click', { 
    index: index,
    number: index + 1,
    imgUrl: props.imageList[index]
  })
}

// 手动切换轮播图
const changeSwiper = (index) => {
  if (index >= 0 && index < props.imageList.length) {
    currentIndex.value = index
  }
}

// 上一张
const prev = () => {
  if (props.imageList.length === 0) return
  
  let newIndex = currentIndex.value - 1
  if (newIndex < 0) {
    newIndex = props.isCircular ? props.imageList.length - 1 : 0
  }
  changeSwiper(newIndex)
}

// 下一张
const next = () => {
  if (props.imageList.length === 0) return
  
  let newIndex = currentIndex.value + 1
  if (newIndex >= props.imageList.length) {
    newIndex = props.isCircular ? 0 : props.imageList.length - 1
  }
  changeSwiper(newIndex)
}

// 监听autoPlay变化
watch(() => props.autoPlay, (newVal) => {
  // 不需要手动控制，uniapp swiper组件会处理
  console.log('自动播放状态:', newVal)
})

// 监听imageList变化
watch(() => props.imageList, (newVal) => {
  if (newVal && newVal.length > 0 && currentIndex.value >= newVal.length) {
    currentIndex.value = 0
  }
}, { immediate: true })

// 暴露给父组件的方法
defineExpose({
  prev,
  next,
  changeSwiper
})
</script>

<style>
.swiper-container {
  position: relative;
  width: 100%;
  height: 220.375rpx;
  overflow: hidden;
  /* box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1); */
}

.swiper {
  width: 100%;
  height: 100%;
}

.swiper-item {
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.swiper-img {
  width: 100%;
  height: 100%;
  display: block;
}

.custom-dots {
  position: absolute;
  bottom: 38.46rpx;
  left: 0;
  right: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 10;
  gap: 20.46rpx;
}

.dot {
  width: 12.23rpx;
  height: 9.615rpx;
  border: 1.923rpx solid #f2f3f8;
  border-radius: 1.923rpx;
  background-color: rgba(255, 255, 255, 0.5);
  transition: all 0.3s;
  cursor: pointer;
}

.dot.active {
  width: 38.46rpx;
  border-radius: 7.3rpx;
  background-color: #ffffff;
  box-shadow: 0 0 19.23rpx rgba(255, 255, 255, 0.8);
}
</style>

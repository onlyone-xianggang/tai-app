<template>
	
  <view class="animation-left-or-right" >
	<!-- 我是一个公共头 -->
	<common-heder />
	
	<!-- this is contents regin -->
	<slot></slot>
	
	<!-- is component tab -->
	<foot-tab @clickTabData=getTabData />
	
  </view>
	
</template>

<script setup >
import commonHeder from './common-heder.vue';
import footTab from './foot-tab.vue';

console.log('我是一个页面左右移动的动画效果组件。。。。')
const getTabData = (val) => {
  console.log(val, 'what are you get ?')
}

</script>

<style scoped >
.animation-left-or-right{
  width: 100vw;
  height: 100vh;
  border: 1px solid red;
  box-sizing: border-box;
  position: relative;
  overflow: hidden;
  touch-action: none;
}
</style>
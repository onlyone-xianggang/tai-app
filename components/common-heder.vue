<template>
  <view
    class="common-heder"
	v-show="props.propsData"
	>
    My name is a common heder !
  </view>
</template>

<script setup >
import {
  defineProps
} from 'vue'

// get data
const props = defineProps({
  propsData: {
	default: false,
	type: Boolean
  }
})

console.log('My name is a common heder !')

</script>

<style scoped >
.common-heder{
  width: 100%;
  height: 300px;
  border: 2px solid blue;
}
</style>
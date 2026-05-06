<template>
  <view class="container">
    <view class="card">
      <view class="marquee-box">
        <view class="marquee-icon">🔔</view>

        <view class="marquee-content">
          <view class="marquee-track" :style="{ left: -offset + 'px' }">
            <view class="marquee-inner" id="marqueeInner">
              <text v-for="(msg, index) in displayItems" :key="index" class="text-item">{{ msg }}</text>
            </view>
            <view class="marquee-inner">
              <text v-for="(msg, index) in displayItems" :key="'b' + index" class="text-item">{{ msg }}</text>
            </view>
          </view>
        </view>

        <view class="marquee-tag">
          <image class="marquee-tag-hot" src="../static/icon_HOT.png"/>
          <view class="marquee-tag-text">Thông báo</view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      displayItems: [
        'Lịch khuyến mãi hàng tuần F168:',
        '⚡️ Thứ 2: Phát thưởng hoa hồng Giới thiệu bạn bè',
        '⚡️ Thứ 3: Thưởng VIP Tuần/Lương VIP tuần',
        '⚡️ Thứ 7: Nạp Tiền Tặng Thêm 5%'
      ],
      offset: 0,
      singleWidth: 0,
      timer: null
    }
  },
  mounted() {
    this.initMarquee()
  },
  beforeDestroy() {
    if (this.timer) {
      clearInterval(this.timer)
    }
  },
  methods: {
    initMarquee() {
      const query = uni.createSelectorQuery().in(this)
      query.select('#marqueeInner').boundingClientRect((res) => {
        if (res && res.width > 0) {
          this.singleWidth = res.width
          this.startScroll()
        } else {
          setTimeout(() => this.initMarquee(), 100)
        }
      }).exec()
    },
    startScroll() {
      if (this.timer) clearInterval(this.timer)
      this.timer = setInterval(() => {
        this.offset += 1
        if (this.offset >= this.singleWidth) {
          this.offset = 0
        }
      }, 16)
    }
  }
}
</script>

<style>
.container {
  width: 100%;
  height: 81.22752rpx;
  padding: 23.076rpx 11.538rpx;
  box-sizing: border-box;
}

.card {}

.marquee-box {
  display: flex;
  align-items: center;
  height: 35.075rpx;
  user-select: none;
  width: 100%;
  box-sizing: border-box;
  overflow: hidden;
}

.marquee-icon {
  font-size: 23.076rpx;
  margin-right: 11.538rpx;
  color: #ff9900;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30.768rpx;
  height: 30.768rpx;
}

.marquee-content {
  flex: 1;
  height: 100%;
  overflow: hidden;
  position: relative;
  margin: 0 6px;
}

.marquee-track {
  position: absolute;
  display: flex;
  align-items: center;
  height: 35.755rpx;
  white-space: nowrap;
  top: 0;
}

.marquee-inner {
  display: flex;
  align-items: center;
  flex-shrink: 0;
}

.text-item {
  font-size: 23.076rpx;
  color: #666;
  white-space: nowrap;
  padding-right: 57.69rpx;
  display: inline-block;
}

.marquee-tag {
  background-color: #ffffff;
  width: 114.20697rpx;
  height: 26.922rpx;
  line-height: 26.922rpx;
  text-align: center;
  display: flex;
  border-radius: 12rpx;
  align-items: center;
  font-size: 19.23rpx;
  color: #FC8B00;
  flex-shrink: 0;
  position: relative;
}

.marquee-tag-hot {
  width: 100%;
  height: 100%;
  position: absolute;
}

.marquee-tag-text {
  position: absolute;
  text-indent: 22rpx;
  font-size: 17.23rpx;
  width: 100%;
  height: 35.075rpx;
  line-height: 35.075rpx;
}
</style>

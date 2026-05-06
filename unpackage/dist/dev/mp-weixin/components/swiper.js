"use strict";
const common_vendor = require("../common/vendor.js");
const imgPathStrin = "../static/swiper-imgs/swiper-";
const _sfc_main = {
  __name: "swiper",
  props: {
    // 图片数组
    imageList: {
      type: Array,
      default: () => [
        imgPathStrin + "2026.png",
        imgPathStrin + "68k.png",
        imgPathStrin + "VIP.png"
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
  },
  emits: ["change", "click"],
  setup(__props, { expose: __expose, emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const currentIndex = common_vendor.ref(0);
    const onSwiperChange = (e) => {
      const { current, source } = e.detail;
      if (source === "touch") {
        currentIndex.value = current;
        emit("change", {
          currentIndex: current,
          currentNumber: current + 1,
          imgUrl: props.imageList[current],
          source: "touch"
        });
      }
    };
    const onAnimationFinish = (e) => {
      const { current, source } = e.detail;
      if (source === "autoplay") {
        currentIndex.value = current;
        emit("change", {
          currentIndex: current,
          currentNumber: current + 1,
          imgUrl: props.imageList[current],
          source: "autoplay"
        });
      }
    };
    const onImageError = (index) => {
      console.warn(`轮播图第 ${index + 1} 张图片加载失败`);
    };
    const handleClick = (index) => {
      emit("click", {
        index,
        number: index + 1,
        imgUrl: props.imageList[index]
      });
    };
    const changeSwiper = (index) => {
      if (index >= 0 && index < props.imageList.length) {
        currentIndex.value = index;
      }
    };
    const prev = () => {
      if (props.imageList.length === 0)
        return;
      let newIndex = currentIndex.value - 1;
      if (newIndex < 0) {
        newIndex = props.isCircular ? props.imageList.length - 1 : 0;
      }
      changeSwiper(newIndex);
    };
    const next = () => {
      if (props.imageList.length === 0)
        return;
      let newIndex = currentIndex.value + 1;
      if (newIndex >= props.imageList.length) {
        newIndex = props.isCircular ? 0 : props.imageList.length - 1;
      }
      changeSwiper(newIndex);
    };
    common_vendor.watch(() => props.autoPlay, (newVal) => {
      console.log("自动播放状态:", newVal);
    });
    common_vendor.watch(() => props.imageList, (newVal) => {
      if (newVal && newVal.length > 0 && currentIndex.value >= newVal.length) {
        currentIndex.value = 0;
      }
    }, { immediate: true });
    __expose({
      prev,
      next,
      changeSwiper
    });
    return (_ctx, _cache) => {
      return {
        a: common_vendor.f(__props.imageList, (img, index, i0) => {
          return {
            a: img,
            b: common_vendor.o(($event) => onImageError(index), index),
            c: common_vendor.o(($event) => handleClick(index), index),
            d: index
          };
        }),
        b: __props.autoPlay,
        c: __props.isCircular,
        d: currentIndex.value,
        e: common_vendor.o(onSwiperChange, "eb"),
        f: common_vendor.o(onAnimationFinish, "5a"),
        g: common_vendor.f(__props.imageList, (img, index, i0) => {
          return {
            a: index,
            b: currentIndex.value === index ? 1 : "",
            c: common_vendor.o(($event) => changeSwiper(index), index)
          };
        })
      };
    };
  }
};
wx.createComponent(_sfc_main);

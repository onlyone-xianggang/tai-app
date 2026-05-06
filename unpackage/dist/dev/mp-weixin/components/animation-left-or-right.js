"use strict";
const common_vendor = require("../common/vendor.js");
if (!Math) {
  (commonHeder + footTab)();
}
const commonHeder = () => "./common-heder.js";
const footTab = () => "./foot-tab.js";
const _sfc_main = {
  __name: "animation-left-or-right",
  setup(__props) {
    console.log("我是一个页面左右移动的动画效果组件。。。。");
    const getTabData = (val) => {
      console.log(val, "what are you get ?");
    };
    return (_ctx, _cache) => {
      return {
        a: common_vendor.o(getTabData, "f2")
      };
    };
  }
};
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-ab7dda2c"]]);
wx.createComponent(Component);

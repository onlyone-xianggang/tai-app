"use strict";
const common_vendor = require("../common/vendor.js");
const _sfc_main = {
  __name: "common-heder",
  props: {
    propsData: {
      default: false,
      type: Boolean
    }
  },
  setup(__props) {
    const props = __props;
    console.log("My name is a common heder !");
    return (_ctx, _cache) => {
      return {
        a: props.propsData
      };
    };
  }
};
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-7da677ee"]]);
wx.createComponent(Component);

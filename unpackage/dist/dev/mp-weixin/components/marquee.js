"use strict";
const common_vendor = require("../common/vendor.js");
const common_assets = require("../common/assets.js");
const _sfc_main = {
  data() {
    return {
      displayItems: [
        "Lịch khuyến mãi hàng tuần F168:",
        "⚡️ Thứ 2: Phát thưởng hoa hồng Giới thiệu bạn bè",
        "⚡️ Thứ 3: Thưởng VIP Tuần/Lương VIP tuần",
        "⚡️ Thứ 7: Nạp Tiền Tặng Thêm 5%"
      ],
      offset: 0,
      singleWidth: 0,
      timer: null
    };
  },
  mounted() {
    this.initMarquee();
  },
  beforeDestroy() {
    if (this.timer) {
      clearInterval(this.timer);
    }
  },
  methods: {
    initMarquee() {
      const query = common_vendor.index.createSelectorQuery().in(this);
      query.select("#marqueeInner").boundingClientRect((res) => {
        if (res && res.width > 0) {
          this.singleWidth = res.width;
          this.startScroll();
        } else {
          setTimeout(() => this.initMarquee(), 100);
        }
      }).exec();
    },
    startScroll() {
      if (this.timer)
        clearInterval(this.timer);
      this.timer = setInterval(() => {
        this.offset += 1;
        if (this.offset >= this.singleWidth) {
          this.offset = 0;
        }
      }, 16);
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.f($data.displayItems, (msg, index, i0) => {
      return {
        a: common_vendor.t(msg),
        b: index
      };
    }),
    b: common_vendor.f($data.displayItems, (msg, index, i0) => {
      return {
        a: common_vendor.t(msg),
        b: "b" + index
      };
    }),
    c: -$data.offset + "px",
    d: common_assets._imports_0$1
  };
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createComponent(Component);

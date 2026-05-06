"use strict";
const common_vendor = require("../common/vendor.js");
const common_assets = require("../common/assets.js");
const public_index = require("../public/index.js");
const prefix1 = "../static/first-tab-list-img/icon_";
const prefix2 = "../static/the-second-tab-list-img/icon_";
const _sfc_main = {
  __name: "foot-tab",
  emits: ["clickTabData"],
  setup(__props, { emit: __emit }) {
    const menu1 = [
      // befor logging in
      {
        id: 0,
        name: "Trang Chủ",
        img: prefix1 + "TrangChu.png",
        component: ""
      },
      {
        id: 1,
        name: "Khuyến Mãi",
        img: prefix1 + "KhuyenMai.png",
        component: ""
      },
      {
        id: 2,
        name: "Tải APP",
        img: prefix1 + "TaiAPP.png",
        component: ""
      },
      {
        id: 3,
        name: "CSKH",
        img: prefix1 + "CSKH.png",
        component: ""
      },
      {
        id: 4,
        name: "Chơi Thử",
        img: prefix1 + "ChoiThu.png",
        component: ""
      }
    ];
    const menu2 = [
      // after logging in
      {
        id: 0,
        name: "Trang Chủ",
        img: prefix2 + "TrangChu.png",
        component: ""
      },
      {
        id: 1,
        name: "Khuyến Mãi",
        img: prefix2 + "KhuyenMai.png",
        component: ""
      },
      {
        id: 2,
        name: "Sinh Lời",
        img: prefix2 + "SinhLoi.png",
        component: ""
      },
      {
        id: 3,
        name: "CSKH",
        img: prefix2 + "CSKH.png",
        component: ""
      },
      {
        id: 4,
        name: "Tôi",
        img: prefix2 + "Toi.png",
        component: ""
      }
    ];
    const clickBeforLoggingIn = [
      prefix1 + "TrangChu1.png",
      prefix1 + "KhuyenMai1.png",
      prefix1 + "TaiAPP.png",
      prefix1 + "CSKH.png",
      prefix1 + "ChoiThu.png"
    ];
    let tabList = common_vendor.ref(menu2);
    tabList.value[0].img = clickBeforLoggingIn[0];
    const emit = __emit;
    const selectTab = (val) => {
      emit("clickTabData", val);
      if (val.id <= 1) {
        tabList.value = public_index.UTL.deepClone(menu1);
        tabList.value[val.id].img = clickBeforLoggingIn[val.id];
      }
    };
    return (_ctx, _cache) => {
      return {
        a: common_assets._imports_0,
        b: common_vendor.f(common_vendor.unref(tabList), (item, k0, i0) => {
          return {
            a: item.img,
            b: common_vendor.t(item.name),
            c: common_vendor.o(($event) => selectTab(item), "db")
          };
        })
      };
    };
  }
};
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-28d0eb2c"]]);
wx.createComponent(Component);

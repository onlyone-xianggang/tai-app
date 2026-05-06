"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const requet_api = require("../../requet/api.js");
require("../../public/utils.js");
const requet_notLoggingInRequest = require("../../requet/notLoggingInRequest.js");
common_vendor.ref(common_vendor.index.getStorageSync("userToken") ? true : false);
const loggingStatus = false;
const rightMenuString = "../../static/right-menu/icon_";
const rightMenu = common_vendor.ref([
  {
    id: 0,
    name: "Sinh Lời",
    icon: rightMenuString + "SinhLời.png",
    path: ""
  },
  {
    id: 1,
    name: "Giới Thiệu Bạn",
    icon: rightMenuString + "GiớiThiệuBạn.png",
    path: ""
  },
  {
    id: 2,
    name: "Đại Lý",
    icon: rightMenuString + "ĐạiLý.png",
    path: ""
  }
]);
const leftMenusListString = "../../static/contents-left-menus/icon_";
const leftMenusList = common_vendor.ref([
  {
    id: 0,
    name: "HOT",
    icon: leftMenusListString + "HOT.png",
    height: "112.18782",
    iconwidth: "60.09375",
    iconheight: "45.07512"
  },
  {
    id: 1,
    name: "CASINO",
    icon: leftMenusListString + "CASINO.png",
    height: "220.39503",
    iconwidth: "130.22556",
    iconheight: "98.16915"
  },
  {
    id: 2,
    name: "NỔ HŨ",
    icon: leftMenusListString + "NỔHŨ.png",
    height: "219.24123",
    iconwidth: "130.22556",
    iconheight: "98.16915"
  },
  {
    id: 3,
    name: "BLOCKCHAIN",
    icon: leftMenusListString + "BLOCKCHAIN.png",
    height: "96.16923",
    iconwidth: "60.09375",
    iconheight: "45.07512"
  },
  {
    id: 4,
    name: "GAME BÀI",
    icon: leftMenusListString + "GAMEBÀI.png",
    height: "96.16923",
    iconwidth: "60.09375",
    iconheight: "45.07512"
  },
  {
    id: 5,
    name: "BẮN CÁ",
    icon: leftMenusListString + "BẮNCÁ.png",
    height: "96.16923",
    iconwidth: "60.09375",
    iconheight: "45.07512"
  },
  {
    id: 6,
    name: "THỂ THAO",
    icon: leftMenusListString + "THỂTHAO.png",
    height: "96.16923",
    iconwidth: "60.09375",
    iconheight: "45.07512"
  },
  {
    id: 7,
    name: "ĐÁ GÀ",
    icon: leftMenusListString + "ĐÁGÀ.png",
    height: "96.16923",
    iconwidth: "60.09375",
    iconheight: "45.07512"
  },
  {
    id: 8,
    name: "CHƠI THỬ",
    icon: leftMenusListString + "CHƠITHỬ.png",
    height: "96.16923",
    iconwidth: "60.09375",
    iconheight: "45.07512"
  }
]);
const tatCaTab = common_vendor.ref([
  {
    id: 0,
    name: "HOT"
  },
  {
    id: 1,
    name: "LỊCH SỬ"
  },
  {
    id: 2,
    name: "YÊU THÍCH"
  }
]);
const tatCaOneData = common_vendor.ref([
  { id: 0, name: "Quyết Chiến Tiền Thưởng Khủng", isLiek: 1, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 1, name: "Tiền Thưởng Khủng", isLiek: 0, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 2, name: "Tiền Khủng", isLiek: 1, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 3, name: "Tiền Thưởng Khủng", isLiek: 0, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 4, name: "Tiền Thưởng ", isLiek: 0, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 5, name: "Tiền Thưởng Khủng", isLiek: 1, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 6, name: "Tiền Khủng", isLiek: 0, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 7, name: "Tiền Thưởng Khủng", isLiek: 1, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 8, name: "Tiền Thưởng Khủng", isLiek: 0, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 9, name: " Khủng", isLiek: 1, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 10, name: "Tiền Thưởng Khủng", isLiek: 0, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 11, name: "Tiền Thưởng Khủng", isLiek: 1, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 12, name: "Tiền Thưởng Khủng", isLiek: 0, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 13, name: "Tiền Thưởng Khủng", isLiek: 1, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 14, name: "Tiền Thưởng Khủng", isLiek: 0, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 15, name: "Tiền Thưởng Khủng", isLiek: 0, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 16, name: "Tiền Thưởng Khủng", isLiek: 1, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 17, name: "Tiền Thưởng Khủng", isLiek: 0, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 18, name: "Tiền Thưởng Khủng", isLiek: 1, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 19, name: "Tiền Thưởng Khủng", isLiek: 0, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 20, name: "Tiền Thưởng Khủng", isLiek: 1, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 21, name: "Tiền Thưởng Khủng", isLiek: 0, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 22, name: "Tiền Thưởng Khủng", isLiek: 0, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 23, name: "Tiền Thưởng Khủng", isLiek: 1, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 24, name: "Tiền Thưởng Khủng", isLiek: 0, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 25, name: "Tiền Thưởng Khủng", isLiek: 1, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 26, name: "Tiền Thưởng Khủng", isLiek: 0, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 27, name: "Tiền Thưởng Khủng", isLiek: 1, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 28, name: "Tiền Thưởng Khủng", isLiek: 0, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 29, name: "Tiền Thưởng Khủng", isLiek: 0, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 30, name: "Tiền Thưởng Khủng", isLiek: 1, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 31, name: "Tiền Thưởng Khủng", isLiek: 0, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 32, name: "Tiền Thưởng Khủng", isLiek: 1, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 33, name: "Tiền Thưởng Khủng", isLiek: 0, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 34, name: "Tiền Thưởng Khủng", isLiek: 1, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 35, name: "Tiền Thưởng Khủng", isLiek: 0, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 36, name: "Tiền Thưởng Khủng", isLiek: 0, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 37, name: "Tiền Thưởng Khủng", isLiek: 1, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 38, name: "Tiền Thưởng Khủng", isLiek: 0, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 39, name: "Tiền Thưởng Khủng", isLiek: 1, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 40, name: "Tiền Thưởng Khủng", isLiek: 0, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 41, name: "Tiền Thưởng Khủng", isLiek: 1, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 42, name: "Tiền Thưởng Khủng", isLiek: 0, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 43, name: "Tiền Thưởng Khủng", isLiek: 0, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 44, name: "Tiền Thưởng Khủng", isLiek: 1, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 45, name: "Tiền Thưởng Khủng", isLiek: 0, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 46, name: "Tiền Thưởng Khủng", isLiek: 1, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 47, name: "Tiền Thưởng Khủng", isLiek: 0, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 48, name: "Tiền Thưởng Khủng", isLiek: 1, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 49, name: "Tiền Thưởng Khủng", isLiek: 0, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 50, name: "Tiền Thưởng Khủng", isLiek: 0, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 51, name: "Tiền Thưởng Khủng", isLiek: 1, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 52, name: "Tiền Thưởng Khủng", isLiek: 0, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 53, name: "Tiền Thưởng Khủng", isLiek: 1, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 54, name: "Tiền Thưởng Khủng", isLiek: 0, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 55, name: "Tiền Thưởng Khủng", isLiek: 1, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 56, name: "Tiền Thưởng Khủng", isLiek: 0, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 57, name: "Tiền Thưởng Khủng", isLiek: 0, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 58, name: "Tiền Thưởng Khủng", isLiek: 1, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 59, name: "Tiền Thưởng Khủng", isLiek: 0, icon: "../../static/tat-ca/icon_1686s.png" },
  { id: 60, name: "Tiền Thưởng Khủng", isLiek: 1, icon: "../../static/tat-ca/icon_1686s.png" }
]);
if (!Array) {
  const _easycom_up_button2 = common_vendor.resolveComponent("up-button");
  const _easycom_u_button2 = common_vendor.resolveComponent("u-button");
  const _easycom_up_icon2 = common_vendor.resolveComponent("up-icon");
  const _easycom_up_tag2 = common_vendor.resolveComponent("up-tag");
  const _component_animation_left_or_right = common_vendor.resolveComponent("animation-left-or-right");
  (_easycom_up_button2 + _easycom_u_button2 + _easycom_up_icon2 + _easycom_up_tag2 + _component_animation_left_or_right)();
}
const _easycom_up_button = () => "../../node-modules/uview-plus/components/u-button/u-button.js";
const _easycom_u_button = () => "../../uni_modules/uview-plus/components/u-button/u-button.js";
const _easycom_up_icon = () => "../../node-modules/uview-plus/components/u-icon/u-icon.js";
const _easycom_up_tag = () => "../../node-modules/uview-plus/components/u-tag/u-tag.js";
if (!Math) {
  (swiperVue + marqueeVue + _easycom_up_button + _easycom_u_button + _easycom_up_icon + _easycom_up_tag)();
}
const swiperVue = () => "../../components/swiper.js";
const marqueeVue = () => "../../components/marquee.js";
const itemsPerPage = 18;
const _sfc_main = {
  __name: "index",
  setup(__props) {
    const isSticky = common_vendor.ref(false);
    const checkSticky = () => {
      const query = common_vendor.index.createSelectorQuery().in(common_vendor.getCurrentInstance());
      query.select(".trang-chu-contents").boundingClientRect((rect) => {
        if (rect) {
          const distance = rect.top - 89.856;
          isSticky.value = distance >= -50 && distance <= 50;
        }
      }).exec();
    };
    const loggingIn = () => {
      let loggingURL = requet_api.API.trangChuInterface.allData;
      console.log(loggingURL, "loggingURL");
      console.log(requet_notLoggingInRequest.request, "look look what is ?");
      requet_notLoggingInRequest.request(loggingURL, (data) => {
        console.log(data, "my want this data .");
      }, "GET");
    };
    const clickMenu = (item) => {
      console.log(item.name);
    };
    let tatCaTabIndex = common_vendor.ref(0);
    let textIndexActive = common_vendor.ref({});
    const clickTatCaTab = (item) => {
      console.log(item);
      tatCaTabIndex.value = item.id;
      textIndexActive.value = tabListWidthData.value[item.id];
    };
    common_vendor.ref(0);
    common_vendor.ref(0);
    common_vendor.computed(() => Math.ceil(tatCaOneData.value.length / itemsPerPage));
    const tabListWidthData = common_vendor.ref([]);
    const getTabTextWidth = () => {
      const query = common_vendor.index.createSelectorQuery().in(common_vendor.getCurrentInstance());
      query.selectAll(".tat-ca-tab-list-text").boundingClientRect((rects) => {
        tabListWidthData.value = rects.map((rect, index) => ({
          id: index,
          left: rect.left,
          width: rect.width
        }));
        textIndexActive.value = tabListWidthData.value[0];
      }).exec();
    };
    const tabListWidth = common_vendor.ref(0);
    const getTabListWidth = () => {
      const query = common_vendor.index.createSelectorQuery().in(common_vendor.getCurrentInstance());
      query.select(".tat-ca-tab-list").boundingClientRect((rect) => {
        tabListWidth.value = rect.width;
        console.log("tat-ca-tab-list 宽度:", rect.width);
      }).exec();
    };
    common_vendor.onMounted(() => {
      getTabTextWidth();
      getTabListWidth();
      const scrollEl = document.querySelector(".body-y-auto");
      if (scrollEl) {
        scrollEl.addEventListener("scroll", checkSticky);
      }
      checkSticky();
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_assets._imports_0,
        b: !common_vendor.unref(loggingStatus)
      }, !common_vendor.unref(loggingStatus) ? {
        c: common_vendor.o(($event) => loggingIn(), "86"),
        d: common_vendor.f(common_vendor.unref(rightMenu), (item, k0, i0) => {
          return {
            a: item.icon,
            b: common_vendor.t(item.name),
            c: item.id,
            d: common_vendor.o(($event) => clickMenu(item), item.id)
          };
        })
      } : {}, {
        e: common_vendor.unref(loggingStatus)
      }, common_vendor.unref(loggingStatus) ? {} : {}, {
        f: isSticky.value ? 1 : "",
        g: common_vendor.f(common_vendor.unref(leftMenusList), (item, k0, i0) => {
          return {
            a: item.icon,
            b: item.iconwidth + "rpx",
            c: item.iconheight + "rpx",
            d: common_vendor.t(item.name),
            e: item.id,
            f: item.height + "rpx"
          };
        }),
        h: common_vendor.f(common_vendor.unref(tatCaTab), (item, k0, i0) => {
          return {
            a: common_vendor.t(item.name),
            b: item.id == common_vendor.unref(tatCaTabIndex) ? "#FC8B00" : "#171616",
            c: item.id,
            d: common_vendor.o(($event) => clickTatCaTab(item), item.id)
          };
        }),
        i: (common_vendor.unref(textIndexActive).left - tabListWidth.value - common_vendor.unref(textIndexActive).width / 4) * 1.923 + "rpx",
        j: common_vendor.unref(textIndexActive).width * 1.923 + "rpx",
        k: common_vendor.p({
          name: "photo",
          color: "#666"
        }),
        l: common_vendor.p({
          text: "标签",
          plain: true,
          shape: "circle"
        }),
        m: common_vendor.p({
          text: "标签",
          type: "warning",
          shape: "circle"
        })
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-a3661caa"]]);
wx.createPage(MiniProgramPage);

"use strict";
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
const common_vendor = require("./common/vendor.js");
const uni_modules_uviewPlus_index = require("./uni_modules/uview-plus/index.js");
if (!Math) {
  "./pages/Trang-Chu/index.js";
}
common_vendor.index.CryptoJS = common_vendor.CryptoJS;
globalThis.CryptoJS = common_vendor.CryptoJS;
const _sfc_main = {
  onLaunch: function() {
    console.log("App Launch");
  },
  onShow: function() {
    console.log("App Show");
  },
  onHide: function() {
    console.log("App Hide");
  }
};
const animationLeftOrRight = () => "./components/animation-left-or-right.js";
function createApp() {
  const app = common_vendor.createSSRApp(_sfc_main);
  app.component("animation-left-or-right", animationLeftOrRight);
  app.use(uni_modules_uviewPlus_index.uviewPlus);
  return {
    app
  };
}
createApp().app.mount("#app");
exports.createApp = createApp;

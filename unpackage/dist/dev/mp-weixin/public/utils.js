"use strict";
const common_vendor = require("../common/vendor.js");
const cuisineList = common_vendor.ref([
  {
    id: 0,
    label: "湘菜",
    value: 0
  },
  {
    id: 1,
    label: "川菜",
    value: 1
  },
  {
    id: 2,
    label: "粤菜",
    value: 2
  },
  {
    id: 3,
    label: "‌鲁菜",
    value: 3
  },
  {
    id: 4,
    label: "‌苏菜",
    value: 4
  },
  {
    id: 5,
    label: "‌浙菜",
    value: 5
  },
  {
    id: 6,
    label: "‌徽菜",
    value: 6
  },
  {
    id: 7,
    label: "‌闽菜",
    value: 7
  }
]);
common_vendor.index.setStorageSync("ZDCX", cuisineList.value);
const UTILS = {
  // 得到小程序右上角胶囊信息-用于页面顶部预留白位置
  custom: () => {
    return common_vendor.index.getMenuButtonBoundingClientRect();
  },
  // 设备宽高信息
  widthHeight: () => {
    return common_vendor.index.getSystemInfoSync();
  },
  // 获取用户token
  userToken: () => {
    return common_vendor.index.getStorageSync("userToken");
  },
  // 获取用户信息
  userInfo: () => {
    return common_vendor.index.getStorageSync("userInfo");
  },
  // 获取其他存储
  getZD: (name) => {
    common_vendor.index.setStorageSync("ZDCX", cuisineList.value);
    return common_vendor.index.getStorageSync(name) || [];
  },
  // 根据value或label查找label或value
  serchVol: (ZDNAME, val) => {
    let temp = "";
    common_vendor.index.getStorageSync(ZDNAME).map((item) => {
      if (item.value == val)
        temp = item.label;
      if (item.label == val)
        temp = item.value;
    });
    return temp;
  },
  // 弹窗提示
  alert: (prompt) => {
    const title = prompt != null ? String(prompt) : "提示消息";
    common_vendor.index.showToast({
      title,
      icon: "none",
      duration: 1400,
      mask: false
    });
  },
  // 询问框
  askAbout: (prompt, callback) => {
    common_vendor.index.showModal({
      title: "提示",
      content: prompt,
      success: function(res) {
        if (res.confirm) {
          callback(true);
        } else {
          common_vendor.index.showToast({
            title: "您已取消操作",
            icon: "none",
            duration: 1400,
            mask: false
          });
        }
      }
    });
  },
  // 清除指定缓存
  moveStorage: (name) => {
    common_vendor.index.removeStorage({
      key: name,
      success: () => {
        console.log("数据移除成功！");
      },
      fail: (err) => {
        console.error("移除失败：", err);
      }
    });
  },
  // 各种正则校验 - 命名以简单的首字母大写，例：手机号=SJH
  checkInterface: (is, val) => {
    let temp = false;
    let promptW = (prompt) => {
      const message = prompt != null ? String(prompt) : "输入格式不正确";
      common_vendor.index.showToast({
        title: message,
        icon: "none",
        duration: 1400,
        mask: false
      });
    };
    switch (is) {
      case "SJH":
        const SJH = /^1[3-9]\d{9}$/;
        if (!SJH.test(val)) {
          promptW("请正确输入手机号");
          temp = true;
        }
    }
    return temp;
  }
};
exports.UTILS = UTILS;

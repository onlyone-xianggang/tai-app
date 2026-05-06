"use strict";
const common_vendor = require("../common/vendor.js");
const public_utils = require("../public/utils.js");
const requet_even = require("./even.js");
const requet_set_header = require("./set_header.js");
const public_aes = require("../public/aes.js");
const needDecrypt = (data) => {
  if (typeof data === "string" && data.length > 20) {
    const isBase64 = /^[A-Za-z0-9+/]+=*$/.test(data);
    const isHex = /^[A-Fa-f0-9]+$/.test(data) && data.length % 2 === 0;
    return isBase64 || isHex;
  }
  return false;
};
const decryptData = (data, inputFormat = "base64") => {
  try {
    const decrypted = public_aes.aesDecrypt(data, public_aes.AES_KEY, public_aes.AES_IV, inputFormat, "utf8");
    console.log("解密后的原始字符串:", decrypted);
    try {
      return JSON.parse(decrypted);
    } catch (jsonErr) {
      console.log("解密后不是JSON格式，直接返回字符串");
      return decrypted;
    }
  } catch (err) {
    console.error("解密失败:", err);
    return null;
  }
};
const recursivelyDecrypt = (obj, depth = 0) => {
  if (obj === null || obj === void 0) {
    return obj;
  }
  if (typeof obj === "string") {
    if (needDecrypt(obj)) {
      let decrypted = decryptData(obj, "base64");
      if (decrypted === null) {
        decrypted = decryptData(obj, "hex");
      }
      if (decrypted !== null) {
        if (typeof decrypted === "object") {
          return recursivelyDecrypt(decrypted, depth + 1);
        }
        return decrypted;
      }
    }
    return obj;
  }
  if (Array.isArray(obj)) {
    return obj.map((item) => recursivelyDecrypt(item, depth + 1));
  }
  if (typeof obj === "object") {
    const result = {};
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        const value = obj[key];
        if (typeof value === "string" && needDecrypt(value)) {
          let decrypted = decryptData(value, "base64");
          if (decrypted === null) {
            decrypted = decryptData(value, "hex");
          }
          if (decrypted !== null) {
            if (typeof decrypted === "object") {
              result[key] = recursivelyDecrypt(decrypted, depth + 1);
            } else {
              result[key] = decrypted;
            }
          } else {
            result[key] = value;
          }
        } else {
          result[key] = recursivelyDecrypt(value, depth + 1);
        }
      }
    }
    return result;
  }
  return obj;
};
const handleResponseData = (res) => {
  try {
    if (typeof res === "string" && needDecrypt(res)) {
      let decrypted = decryptData(res, "base64");
      if (decrypted === null) {
        decrypted = decryptData(res, "hex");
      }
      if (decrypted !== null) {
        res = decrypted;
      }
    }
    return recursivelyDecrypt(res);
  } catch (err) {
    console.error("处理数据出错:", err);
    return res;
  }
};
const request = (listName, callback, method, params) => {
  common_vendor.index.request({
    url: requet_even.evenURL + listName,
    method,
    data: params || null,
    header: requet_set_header.headers(),
    success: async (res) => {
      console.log("原始响应:", res);
      console.log("响应数据:", res.data);
      if (!res.data || typeof res.data !== "object") {
        const processedData = handleResponseData(res.data);
        callback(processedData);
        return;
      }
      if (res.data.code != 0 && res.data.code != 401) {
        public_utils.UTILS.alert(res.data.msg || "请求失败");
      } else if (res.data.code == 401) {
        public_utils.UTILS.alert("账号未登录或登录过期");
      } else {
        const processedData = handleResponseData(res.data);
        console.log("处理后数据:", processedData);
        callback(processedData);
      }
    },
    fail: (err) => {
      console.error("请求失败:", err);
      public_utils.UTILS.alert(err.msg || "网络错误，请稍后重试");
    }
  });
};
exports.request = request;

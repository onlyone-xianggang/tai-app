"use strict";
const common_vendor = require("../common/vendor.js");
const AES_KEY = "QD2024SecretKey1234567890ABCDEF0";
const AES_IV = "QD2024IV12345678";
const getCryptoJS = () => {
  if (typeof common_vendor.index !== "undefined" && common_vendor.index.CryptoJS) {
    return common_vendor.index.CryptoJS;
  }
  if (typeof globalThis !== "undefined" && globalThis.CryptoJS) {
    return globalThis.CryptoJS;
  }
  throw new Error("CryptoJS 未初始化，请确保在 App.vue 中已引入");
};
const stringToWordArray = (str) => {
  return getCryptoJS().enc.Utf8.parse(str);
};
const hexToWordArray = (hex) => {
  return getCryptoJS().enc.Hex.parse(hex);
};
const wordArrayToHex = (wordArray) => {
  return getCryptoJS().enc.Hex.stringify(wordArray);
};
const wordArrayToString = (wordArray) => {
  return getCryptoJS().enc.Utf8.stringify(wordArray);
};
const aesDecrypt = (encryptedData, key, iv, inputFormat = "base64", outputFormat = "utf8") => {
  const CryptoJS = getCryptoJS();
  if (!encryptedData || !key || !iv) {
    throw new Error("加密数据、密钥和IV都不能为空");
  }
  if (key.length !== 32) {
    throw new Error("密钥长度必须是32字节，当前: " + key.length);
  }
  if (iv.length !== 16) {
    throw new Error("IV长度必须是16字节，当前: " + iv.length);
  }
  const keyWordArray = stringToWordArray(key);
  const ivWordArray = stringToWordArray(iv);
  let encryptedWordArray;
  if (inputFormat === "hex") {
    encryptedWordArray = hexToWordArray(encryptedData);
  } else {
    encryptedWordArray = CryptoJS.enc.Base64.parse(encryptedData);
  }
  const decrypted = CryptoJS.AES.decrypt(
    { ciphertext: encryptedWordArray },
    keyWordArray,
    {
      iv: ivWordArray,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7
    }
  );
  if (outputFormat === "raw") {
    return wordArrayToHex(decrypted);
  }
  return wordArrayToString(decrypted);
};
exports.AES_IV = AES_IV;
exports.AES_KEY = AES_KEY;
exports.aesDecrypt = aesDecrypt;

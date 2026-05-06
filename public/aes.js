/**
 * AES 解密工具 - 使用 crypto-js
 * AES-256-CBC 模式，PKCS7 填充
 */

// 默认密钥和IV (与后端保持一致)
const AES_KEY = 'QD2024SecretKey1234567890ABCDEF0';
const AES_IV = 'QD2024IV12345678';

/**
 * 获取 CryptoJS 实例
 */
const getCryptoJS = () => {
  // uni-app 环境
  if (typeof uni !== 'undefined' && uni.CryptoJS) {
    return uni.CryptoJS;
  }
  // 尝试从全局获取
  if (typeof globalThis !== 'undefined' && globalThis.CryptoJS) {
    return globalThis.CryptoJS;
  }
  throw new Error('CryptoJS 未初始化，请确保在 App.vue 中已引入');
};

/**
 * 将字符串转换为 WordArray (crypto-js 格式)
 */
const stringToWordArray = (str) => {
  return getCryptoJS().enc.Utf8.parse(str);
};

/**
 * 将十六进制字符串转换为 WordArray
 */
const hexToWordArray = (hex) => {
  return getCryptoJS().enc.Hex.parse(hex);
};

/**
 * 将 WordArray 转换为十六进制字符串
 */
const wordArrayToHex = (wordArray) => {
  return getCryptoJS().enc.Hex.stringify(wordArray);
};

/**
 * 将 WordArray 转换为字符串
 */
const wordArrayToString = (wordArray) => {
  return getCryptoJS().enc.Utf8.stringify(wordArray);
};

/**
 * AES-256-CBC 解密
 * @param {string} encryptedData - 加密后的数据 (Base64 或 Hex 格式)
 * @param {string} key - 解密密钥 (32字节)
 * @param {string} iv - 初始向量 (16字节)
 * @param {string} inputFormat - 输入格式: 'base64' 或 'hex' (默认 'base64')
 * @param {string} outputFormat - 输出格式: 'utf8' 或 'raw' (默认 'utf8')
 * @returns {string} 解密后的字符串
 */
const aesDecrypt = (encryptedData, key, iv, inputFormat = 'base64', outputFormat = 'utf8') => {
  const CryptoJS = getCryptoJS();
  
  // 参数验证
  if (!encryptedData || !key || !iv) {
    throw new Error('加密数据、密钥和IV都不能为空');
  }

  if (key.length !== 32) {
    throw new Error('密钥长度必须是32字节，当前: ' + key.length);
  }

  if (iv.length !== 16) {
    throw new Error('IV长度必须是16字节，当前: ' + iv.length);
  }

  // 转换密钥和IV为 WordArray
  const keyWordArray = stringToWordArray(key);
  const ivWordArray = stringToWordArray(iv);

  // 转换输入数据为 WordArray
  let encryptedWordArray;
  if (inputFormat === 'hex') {
    encryptedWordArray = hexToWordArray(encryptedData);
  } else {
    encryptedWordArray = CryptoJS.enc.Base64.parse(encryptedData);
  }

  // 使用 crypto-js 进行解密
  const decrypted = CryptoJS.AES.decrypt(
    { ciphertext: encryptedWordArray },
    keyWordArray,
    {
      iv: ivWordArray,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7
    }
  );

  if (outputFormat === 'raw') {
    return wordArrayToHex(decrypted);
  }

  return wordArrayToString(decrypted);
};

export {
  aesDecrypt,
  AES_KEY,
  AES_IV,
  hexToWordArray,
  wordArrayToHex,
  stringToWordArray,
  wordArrayToString
};

export default {
  aesDecrypt,
  AES_KEY,
  AES_IV,
  hexToWordArray,
  wordArrayToHex,
  stringToWordArray,
  wordArrayToString
};

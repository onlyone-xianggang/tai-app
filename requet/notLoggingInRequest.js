import API from './api';
import UTILS from '../public/utils';
import evenURL from './even';
import headers from './set_header.js';
import { aesDecrypt, AES_KEY, AES_IV } from '../public/aes.js';

// wether need decrypt
const needDecrypt = (data) => {
  if (typeof data === 'string' && data.length > 20) {
    const isBase64 = /^[A-Za-z0-9+/]+=*$/.test(data);
    const isHex = /^[A-Fa-f0-9]+$/.test(data) && data.length % 2 === 0;
    return isBase64 || isHex;
  }
  return false;
};

// decrypt data
const decryptData = (data, inputFormat = 'base64') => {
  try {
    const decrypted = aesDecrypt(data, AES_KEY, AES_IV, inputFormat, 'utf8');
    console.log('解密后的原始字符串:', decrypted);

    // 尝试解析为 JSON
    try {
      return JSON.parse(decrypted);
    } catch (jsonErr) {
      // 如果不是 JSON，可能是字符串，直接返回
      console.log('解密后不是JSON格式，直接返回字符串');
      return decrypted;
    }
  } catch (err) {
    console.error('解密失败:', err);
    // 解密失败时返回原始数据
    return null;
  }
};

// 递归遍历并解密所有加密字段
const recursivelyDecrypt = (obj, depth = 0) => {
  if (obj === null || obj === undefined) {
    return obj;
  }

  // 如果是字符串，检查是否需要解密
  if (typeof obj === 'string') {
    if (needDecrypt(obj)) {
      // 先尝试 Base64 格式解密
      let decrypted = decryptData(obj, 'base64');
      if (decrypted === null) {
        // 再尝试 Hex 格式解密
        decrypted = decryptData(obj, 'hex');
      }
      if (decrypted !== null) {
        // 如果解密结果是对象或数组，递归处理
        if (typeof decrypted === 'object') {
          return recursivelyDecrypt(decrypted, depth + 1);
        }
        return decrypted;
      }
    }
    return obj;
  }

  // 如果是数组，遍历并递归处理每个元素
  if (Array.isArray(obj)) {
    return obj.map(item => recursivelyDecrypt(item, depth + 1));
  }

  // 如果是对象，遍历所有属性并递归处理
  if (typeof obj === 'object') {
    const result = {};
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        const value = obj[key];
        // 检查属性值是否需要解密
        if (typeof value === 'string' && needDecrypt(value)) {
          let decrypted = decryptData(value, 'base64');
          if (decrypted === null) {
            decrypted = decryptData(value, 'hex');
          }
          if (decrypted !== null) {
            if (typeof decrypted === 'object') {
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

  // 其他类型（number, boolean, function 等）直接返回
  return obj;
};

// process data
const handleResponseData = (res) => {
  try {
    // 先尝试解密整个响应（如果整个响应是加密的）
    if (typeof res === 'string' && needDecrypt(res)) {
      let decrypted = decryptData(res, 'base64');
      if (decrypted === null) {
        decrypted = decryptData(res, 'hex');
      }
      if (decrypted !== null) {
        res = decrypted;
      }
    }
    // 对整个响应进行递归解密
    return recursivelyDecrypt(res);
  } catch (err) {
    console.error('处理数据出错:', err);
    // 出错时返回原始数据
    return res;
  }
};

// not logging in request fucnction
const request = (listName, callback, method, params) => {
  uni.request({
    url: evenURL + listName,
    method: method,
    data: params || null,
    header: headers(),
    success: async (res) => {
      console.log('原始响应:', res)
      console.log('响应数据:', res.data)

      // 确保 res.data 是对象且有 code 属性
      if (!res.data || typeof res.data !== 'object') {
        // 如果不是对象，可能是加密的字符串，尝试处理
        const processedData = handleResponseData(res.data);
        callback(processedData)
        return;
      }

      // 检查响应状态码
      if (res.data.code != 0 && res.data.code != 401) {
        UTILS.alert(res.data.msg || '请求失败')
      } else if (res.data.code == 401) {
        UTILS.alert('账号未登录或登录过期')
      } else {
        // 处理可能的加密数据 - 使用递归解密
        const processedData = handleResponseData(res.data);
        console.log('处理后数据:', processedData)
        callback(processedData)
      }
    },
    fail: (err) => {
      console.error('请求失败:', err)
      // process error
      UTILS.alert(err.msg || '网络错误，请稍后重试')
    }
  })
}

export default request

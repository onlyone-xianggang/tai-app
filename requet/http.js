import evenURL from './even';
import UTILS from '../public/utils';
import headers from './set_header.js';
import checkForm from '../public/fieldCheckLibrary.js';
import loginStatus from '../pages/Trang-Chu/index.js';
import { aesDecrypt, AES_KEY, AES_IV } from '../public/aes.js';

// 参数拼接
const addParams = (URL, params) => {
  let temp = URL + '?'
  for(let i in params) {
	temp += i + '=' + params[i] + '&&'
  }
  return temp.slice(0, temp.length-2)
}

// 参数校验
const checkParams = (params, sign) => {
  return new Promise((resolve, reject) => {
	if(sign) {
	  for(let i in params) {
		console.log(i, typeof params[i], '这是什么类型11')
		if(checkForm.noCheck.indexOf(i) == -1) {
		  if(params[i] == '' || (typeof params[i] == 'object' && params[i].length <= 0)) {
		    console.log(i, ' - 校验字段成功')
		    reject(checkForm[sign][i])
		  } else resolve('')
		} else resolve('')
		
	  }
	} else resolve('')
  })
  
}

// 解密加密字段
const decryptField = (value) => {
  if (typeof value !== 'string' || value.length < 20) {
    return value;
  }
  
  try {
    // 尝试 Base64 格式解密
    const decrypted = aesDecrypt(value, AES_KEY, AES_IV, 'base64', 'utf8');
    if (decrypted && decrypted.length > 0) {
      // 尝试解析为 JSON
      try {
        return JSON.parse(decrypted);
      } catch {
        // 不是 JSON，返回字符串
        return decrypted;
      }
    }
  } catch (err) {
    // Base64 解密失败，尝试 Hex
    try {
      const decrypted = aesDecrypt(value, AES_KEY, AES_IV, 'hex', 'utf8');
      if (decrypted && decrypted.length > 0) {
        try {
          return JSON.parse(decrypted);
        } catch {
          return decrypted;
        }
      }
    } catch {
      // Hex 也失败，不解密
    }
  }
  return value;
}

// 递归解密对象中的加密字段
const recursivelyDecrypt = (obj) => {
  if (obj === null || obj === undefined) {
    return obj;
  }
  
  // 如果是字符串，直接尝试解密
  if (typeof obj === 'string') {
    return decryptField(obj);
  }
  
  // 如果是数组
  if (Array.isArray(obj)) {
    return obj.map(item => recursivelyDecrypt(item));
  }
  
  // 如果是对象
  if (typeof obj === 'object') {
    const result = {};
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        const value = obj[key];
        // 某些特定字段需要解密
        if (key === 'data' || key === 'content' || key === 'message' || key === 'body') {
          if (typeof value === 'string' && value.length > 20) {
            const decrypted = decryptField(value);
            if (decrypted !== value && typeof decrypted === 'object') {
              result[key] = recursivelyDecrypt(decrypted);
              continue;
            } else if (decrypted !== value) {
              result[key] = decrypted;
              continue;
            }
          }
        }
        result[key] = recursivelyDecrypt(value);
      }
    }
    return result;
  }
  
  return obj;
}

// 防止加载窗不关闭
const closeLoading = () => {
  setTimeout(() => { uni.hideLoading() }, 2000)
}

// 请求实例
const request = async (URL, callback, method, prompt, params, sign) => {
  
  // 校验表单
  checkParams(params, sign)
  .then(async res => {
	
	// 提示
	uni.showLoading({
	  title: prompt
	})
	
	// 多种请求方法在这里进行转换
	let tempURL = URL
	if(method == 'GET' || method == 'DELETE') {
	  tempURL = addParams(URL, params)
	  params = null
	}

	console.log({header:headers()})
	console.log({url:evenURL + tempURL})
	
	// 添加公共参数userID 
	console.log('111看看用户信息userToken：', uni.getStorageSync('userToken'))
	console.log('222看看用户信息userInfo：', uni.getStorageSync('userInfo'))
	params.userId = uni.getStorageSync('userInfo').userId
	params.merchantId = 1
	console.log('看看参数：')
	console.log(params)
	// 请求实例
	uni.request({
	    url: evenURL + tempURL,
	    method: method,
	    data: params || null,
	    header: headers(),
	    success: async (res) => {
	      console.log('http.js - 原始响应:', res)
	      console.log('http.js - 响应数据:', res.data)
		  // 关闭加载提示
		  uni.hideLoading()
		  closeLoading()

          // 确保 res.data 存在
          if (!res.data) {
            UTILS.alert('服务器返回数据为空')
            return;
          }

	      // 处理成功的情况
		  if(res.data.code != 0 && res.data.code != 401) {
		  UTILS.alert(res.data.msg || '请求失败')
		  } else if(res.data.code == 401) {
		    // 登录过期处理
		    UTILS.alert('账号未登录或登录过期')
		    // 清空本地数据
		    // uni.clearStorageSync()
		    UTILS.moveStorage('userToken')
		    UTILS.moveStorage('userInfo')
		    // 变更页面登录状态
		    loginStatus.isLoginOut.value = false
		  } else {
		    // 处理可能的加密数据 - 只解密特定字段
		    const processedData = recursivelyDecrypt(res.data);
		    console.log('http.js - 处理后数据:', processedData)
		    callback(processedData);
		  }
	    },
	    fail: (err) => {
	      console.error('http.js - 请求失败:', err)
		  // 关闭加载提示
		  uni.hideLoading()
		  closeLoading()
	      // 处理错误情况
	   UTILS.alert(err.msg || '网络错误，请稍后重试')
	    }
	})
	 })
	 .catch(err => {
	if(err != '') UTILS.alert(err || '发生未知错误')
	 })
}

export default request


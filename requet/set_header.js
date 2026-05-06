import UTLIS from '../public/utils.js'

// 创建请求实例
const headers = () => {
  return {
    'Accept': 'application/json',
    'Authorization': UTLIS.userToken() == null ? '' : UTLIS.userToken().accessToken
  }
}

export default headers

import {
  ref
} from 'vue'

// 字典
const cuisineList = ref([
  {
	id: 0,
	label: '湘菜',
	value: 0
  },
  {
	id: 1,
	label: '川菜',
	value: 1
  },
  {
	id: 2,
	label: '粤菜',
	value: 2
  },
  {
	id: 3,
	label: '‌鲁菜',
	value: 3
  },
  {
	id: 4,
	label: '‌苏菜',
	value: 4
  },
  {
	id: 5,
	label: '‌浙菜',
	value: 5
  },
  {
	id: 6,
	label: '‌徽菜',
	value: 6
  },
  {
	id: 7,
	label: '‌闽菜',
	value: 7
  }
])

// 假装请求后的存储-菜系字典
uni.setStorageSync('ZDCX', cuisineList.value)

export default {
  // 得到小程序右上角胶囊信息-用于页面顶部预留白位置
  custom: () => {
    return uni.getMenuButtonBoundingClientRect()
  },
  // 设备宽高信息
  widthHeight: () => {
    return uni.getSystemInfoSync()
  },
  // 获取用户token
  userToken: () => {
    return uni.getStorageSync('userToken')
  },
  // 获取用户信息
  userInfo: () => {
    return uni.getStorageSync('userInfo')
  },
  // 获取其他存储
  getZD: (name) => {
	uni.setStorageSync('ZDCX', cuisineList.value)
    return uni.getStorageSync(name) || []
  },
  // 根据value或label查找label或value
  serchVol: (ZDNAME, val) => {
	let temp = ''
	uni.getStorageSync(ZDNAME).map(item => {
	  if(item.value == val) temp = item.label
	  if(item.label == val) temp = item.value
	})
	return temp
  },
  // 弹窗提示
  alert: (prompt) => {
    // 检查prompt是否为有效字符串，如果不是则使用默认值
    const title = prompt != null ? String(prompt) : '提示消息';
    uni.showToast({
      title: title,
      icon: 'none',
      duration: 1400,
      mask: false
    })
  },
  // 询问框
  askAbout: (prompt, callback) => {
    uni.showModal({
      title: '提示',
      content: prompt,
      success: function (res) {
        if (res.confirm) {
    	  callback(true)
        } else {
    	  uni.showToast({
    	    title: '您已取消操作',
    	    icon: 'none',
    	    duration: 1400,
    	    mask: false
    	  })
        }
      }
    })
  },
  // 清除指定缓存
  moveStorage: (name) => {
	uni.removeStorage({
	  key: name,
	  success: () => {
	    console.log('数据移除成功！');
	  },
	  fail: (err) => {
	    console.error('移除失败：', err);
	  }
	})
  },
  // 各种正则校验 - 命名以简单的首字母大写，例：手机号=SJH
  checkInterface: (is, val) => {
    let temp = false
    let promptW = (prompt) => {
      const message = prompt != null ? String(prompt) : '输入格式不正确';
      uni.showToast({
        title: message,
        icon: 'none',
        duration: 1400,
        mask: false
      })
    }
    switch(is) {
      case 'SJH':
        const SJH = /^1[3-9]\d{9}$/
     if(!SJH.test(val)) {
       promptW('请正确输入手机号')
       temp = true
     }
    }
    return temp
  }
}

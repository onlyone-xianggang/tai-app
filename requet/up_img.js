import API from "./api"
import evenURL from './even';
import headers from "./set_header"
import UTILS from "../public/utils"

const upImg = (callback, type) => {
  let temp = ['chooseImage', 'chooseVideo']
  let i = type || 0
  console.log(i, '下标是？？？？？？？？？？？？')

  // 获取本地文件
  uni[temp[i]]({
    count: 1,
    // sizeType: ['original', 'compressed'],
  	sourceType: ['album', 'camera'],
  	success: (res) => {
  	  let tempFilePaths = ''
	  // 提示
	  uni.showLoading({
	    title: '上传中...'
	  })
  	  if (i == 0) tempFilePaths = res.tempFilePaths[0]
	  else tempFilePaths = res.tempFilePath
		
	  // 上传到服务器
	  let tempdata = ''
	  uni.uploadFile({
		url: evenURL + API.upImg,
		filePath: tempFilePaths,
		name: 'file',
		header: headers(),
		formData: {
		  'user': 'test'
		},
		success: (uploadFileRes) => {
		  tempdata = JSON.parse(uploadFileRes.data).data
		  uni.hideLoading()
		  UTILS.alert('上传成功')
		  callback(tempdata)
		},
		fail: (error) => {
		  console.error('上失败了？', error)
		  uni.hideLoading()
		  UTILS.alert('图片上传失败，请重新上传')
		}
	  })
  	},
  	fail: (err) => {
  	  console.log(err)
  	}
  })
}

export default upImg

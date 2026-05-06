// 当前环境
const even = process.env.NODE_ENV

 // 环境变量
let URL = 'https://vnapi.nutrafolpro.com'


switch(even) {
  case 'production': // 生产环境
    URL = 'https://vnapi.nutrafolpro.com'
	break
  case 'development': // 开发环境
    URL = 'https://vnapi.nutrafolpro.com'
	break
  case 'test': // 测试环境
    URL = 'https://vnapi.nutrafolpro.com'
	break
  case 'User Acceptance Test': // UAT环境
    URL = 'https://vnapi.nutrafolpro.com'
}

export default URL

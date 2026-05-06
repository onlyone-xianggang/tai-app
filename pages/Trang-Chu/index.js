import {
  ref
} from 'vue';

// is logging ?
export const isLoginOut = ref(uni.getStorageSync('userToken') ? true : false)

// get logging in status
export const loggingStatus = false

// to the right of on the loggin button
const rightMenuString = '../../static/right-menu/icon_';
export const rightMenu = ref([
  {
    id: 0,
	name: 'Sinh Lời',
	icon: rightMenuString + 'SinhLời.png',
	path: ''
  },
  {
    id: 1,
	name: 'Giới Thiệu Bạn',
	icon: rightMenuString + 'GiớiThiệuBạn.png',
	path: ''
  },
  {
    id: 2,
	name: 'Đại Lý',
	icon: rightMenuString + 'ĐạiLý.png',
	path: ''
  }
])

// menus list the contents left
const leftMenusListString = '../../static/contents-left-menus/icon_'
export const leftMenusList = ref([
  {
	id: 0,
	name: 'HOT',
	icon: leftMenusListString + 'HOT.png',
	height: '112.18782',
	iconwidth: '60.09375',
	iconheight: '45.07512'
  },
  {
	id: 1,
	name: 'CASINO',
	icon: leftMenusListString + 'CASINO.png',
	height: '220.39503',
	iconwidth: '130.22556',
	iconheight: '98.16915'
  },
  {
	id: 2,
	name: 'NỔ HŨ',
	icon: leftMenusListString + 'NỔHŨ.png',
	height: '219.24123',
	iconwidth: '130.22556',
	iconheight: '98.16915'
  },
  {
	id: 3,
	name: 'BLOCKCHAIN',
	icon: leftMenusListString + 'BLOCKCHAIN.png',
	height: '96.16923',
	iconwidth: '60.09375',
	iconheight: '45.07512'
  },
  {
	id: 4,
	name: 'GAME BÀI',
	icon: leftMenusListString + 'GAMEBÀI.png',
	height: '96.16923',
	iconwidth: '60.09375',
	iconheight: '45.07512'
  },
  {
	id: 5,
	name: 'BẮN CÁ',
	icon: leftMenusListString + 'BẮNCÁ.png',
	height: '96.16923',
	iconwidth: '60.09375',
	iconheight: '45.07512'
  },
  {
	id: 6,
	name: 'THỂ THAO',
	icon: leftMenusListString + 'THỂTHAO.png',
	height: '96.16923',
	iconwidth: '60.09375',
	iconheight: '45.07512'
  },
  {
	id: 7,
	name: 'ĐÁ GÀ',
	icon: leftMenusListString + 'ĐÁGÀ.png',
	height: '96.16923',
	iconwidth: '60.09375',
	iconheight: '45.07512'
  },
  {
  	id: 8,
  	name: 'CHƠI THỬ',
  	icon: leftMenusListString + 'CHƠITHỬ.png',
	height: '96.16923',
	iconwidth: '60.09375',
	iconheight: '45.07512'
  }
])

export const tatCaTab = ref([
  {
	id: 0,
	name: 'HOT'
  },
  {
	id: 1,
	name: 'LỊCH SỬ'
  },
  {
	id: 2,
	name: 'YÊU THÍCH'
  }
])

export const tatCaOneData = ref([
  { id: 0, name: 'Quyết Chiến Tiền Thưởng Khủng', isLiek: 1, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 1, name: 'Tiền Thưởng Khủng', isLiek: 0, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 2, name: 'Tiền Khủng', isLiek: 1, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 3, name: 'Tiền Thưởng Khủng', isLiek: 0, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 4, name: 'Tiền Thưởng ', isLiek: 0, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 5, name: 'Tiền Thưởng Khủng', isLiek: 1, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 6, name: 'Tiền Khủng', isLiek: 0, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 7, name: 'Tiền Thưởng Khủng', isLiek: 1, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 8, name: 'Tiền Thưởng Khủng', isLiek: 0, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 9, name: ' Khủng', isLiek: 1, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 10, name: 'Tiền Thưởng Khủng', isLiek: 0, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 11, name: 'Tiền Thưởng Khủng', isLiek: 1, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 12, name: 'Tiền Thưởng Khủng', isLiek: 0, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 13, name: 'Tiền Thưởng Khủng', isLiek: 1, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 14, name: 'Tiền Thưởng Khủng', isLiek: 0, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 15, name: 'Tiền Thưởng Khủng', isLiek: 0, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 16, name: 'Tiền Thưởng Khủng', isLiek: 1, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 17, name: 'Tiền Thưởng Khủng', isLiek: 0, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 18, name: 'Tiền Thưởng Khủng', isLiek: 1, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 19, name: 'Tiền Thưởng Khủng', isLiek: 0, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 20, name: 'Tiền Thưởng Khủng', isLiek: 1, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 21, name: 'Tiền Thưởng Khủng', isLiek: 0, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 22, name: 'Tiền Thưởng Khủng', isLiek: 0, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 23, name: 'Tiền Thưởng Khủng', isLiek: 1, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 24, name: 'Tiền Thưởng Khủng', isLiek: 0, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 25, name: 'Tiền Thưởng Khủng', isLiek: 1, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 26, name: 'Tiền Thưởng Khủng', isLiek: 0, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 27, name: 'Tiền Thưởng Khủng', isLiek: 1, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 28, name: 'Tiền Thưởng Khủng', isLiek: 0, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 29, name: 'Tiền Thưởng Khủng', isLiek: 0, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 30, name: 'Tiền Thưởng Khủng', isLiek: 1, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 31, name: 'Tiền Thưởng Khủng', isLiek: 0, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 32, name: 'Tiền Thưởng Khủng', isLiek: 1, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 33, name: 'Tiền Thưởng Khủng', isLiek: 0, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 34, name: 'Tiền Thưởng Khủng', isLiek: 1, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 35, name: 'Tiền Thưởng Khủng', isLiek: 0, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 36, name: 'Tiền Thưởng Khủng', isLiek: 0, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 37, name: 'Tiền Thưởng Khủng', isLiek: 1, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 38, name: 'Tiền Thưởng Khủng', isLiek: 0, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 39, name: 'Tiền Thưởng Khủng', isLiek: 1, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 40, name: 'Tiền Thưởng Khủng', isLiek: 0, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 41, name: 'Tiền Thưởng Khủng', isLiek: 1, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 42, name: 'Tiền Thưởng Khủng', isLiek: 0, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 43, name: 'Tiền Thưởng Khủng', isLiek: 0, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 44, name: 'Tiền Thưởng Khủng', isLiek: 1, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 45, name: 'Tiền Thưởng Khủng', isLiek: 0, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 46, name: 'Tiền Thưởng Khủng', isLiek: 1, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 47, name: 'Tiền Thưởng Khủng', isLiek: 0, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 48, name: 'Tiền Thưởng Khủng', isLiek: 1, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 49, name: 'Tiền Thưởng Khủng', isLiek: 0, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 50, name: 'Tiền Thưởng Khủng', isLiek: 0, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 51, name: 'Tiền Thưởng Khủng', isLiek: 1, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 52, name: 'Tiền Thưởng Khủng', isLiek: 0, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 53, name: 'Tiền Thưởng Khủng', isLiek: 1, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 54, name: 'Tiền Thưởng Khủng', isLiek: 0, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 55, name: 'Tiền Thưởng Khủng', isLiek: 1, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 56, name: 'Tiền Thưởng Khủng', isLiek: 0, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 57, name: 'Tiền Thưởng Khủng', isLiek: 0, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 58, name: 'Tiền Thưởng Khủng', isLiek: 1, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 59, name: 'Tiền Thưởng Khủng', isLiek: 0, icon: '../../static/tat-ca/icon_1686s.png' },
  { id: 60, name: 'Tiền Thưởng Khủng', isLiek: 1, icon: '../../static/tat-ca/icon_1686s.png' }
])
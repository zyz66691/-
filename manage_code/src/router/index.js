	import {
		createRouter,
		createWebHashHistory
	} from 'vue-router'
	import news from '@/views/news/list'
	import baoyangyuyue from '@/views/baoyangyuyue/list'
	import fuwuxiangmu from '@/views/fuwuxiangmu/list'
	import storeup from '@/views/storeup/list'
	import users from '@/views/users/list'
	import shangjia from '@/views/shangjia/list'
	import fuwuleixing from '@/views/fuwuleixing/list'
	import cart from '@/views/cart/list'
	import yonghu from '@/views/yonghu/list'
	import tixingyutongzhi from '@/views/tixingyutongzhi/list'
	import orders from '@/views/orders/list'
	import config from '@/views/config/list'
	import discussfuwuxiangmu from '@/views/discussfuwuxiangmu/list'
	import shangjiaRegister from '@/views/shangjia/register'
	import shangjiaCenter from '@/views/shangjia/center'

export const routes = [{
		path: '/login',
		name: 'login',
		component: () => import('../views/login.vue')
	},{
		path: '/',
		name: '首页',
		component: () => import('../views/index'),
		children: [{
			path: '/',
			name: '首页',
			component: () => import('../views/HomeView.vue'),
			meta: {
				affix: true
			}
		}, {
			path: '/updatepassword',
			name: '修改密码',
			component: () => import('../views/updatepassword.vue')
		}
		
		,{
			path: '/shangjiaCenter',
			name: '商家个人中心',
			component: shangjiaCenter
		}
		,{
			path: '/news',
			name: '保养资讯',
			component: news
		}
		,{
			path: '/baoyangyuyue',
			name: '保养预约',
			component: baoyangyuyue
		}
		,{
			path: '/fuwuxiangmu',
			name: '服务项目',
			component: fuwuxiangmu
		}
		,{
			path: '/storeup',
			name: '我的收藏',
			component: storeup
		}
		,{
			path: '/users',
			name: '管理员',
			component: users
		}
		,{
			path: '/shangjia',
			name: '商家',
			component: shangjia
		}
		,{
			path: '/fuwuleixing',
			name: '服务类型',
			component: fuwuleixing
		}
		,{
			path: '/cart',
			name: '购物车',
			component: cart
		}
		,{
			path: '/yonghu',
			name: '用户',
			component: yonghu
		}
		,{
			path: '/tixingyutongzhi',
			name: '提醒与通知',
			component: tixingyutongzhi
		}
		,{
			path: '/orders',
			name: '订单管理',
			component: orders
		}
		,{
			path: '/config',
			name: '轮播图',
			component: config
		}
		,{
			path: '/discussfuwuxiangmu',
			name: '服务项目评论',
			component: discussfuwuxiangmu
		}
		]
	},
	{
		path: '/shangjiaRegister',
		name: '商家注册',
		component: shangjiaRegister
	},
]

const router = createRouter({
	history: createWebHashHistory(process.env.BASE_URL),
	routes
})

export default router

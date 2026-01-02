const config = {
    get() {
        return {
            url : process.env.VUE_APP_BASE_API_URL + process.env.VUE_APP_BASE_API + '/',
            name: process.env.VUE_APP_BASE_API,
			menuList:[
				{
					name: '维修保养管理',
					icon: 'icon-common39',
					child:[
						{
							name:'服务项目',
							url:'/index/fuwuxiangmuList'
						},
					]
				},
				{
					name: '商家管理',
					icon: 'icon-common4',
					child:[
						{
							name:'商家',
							url:'/index/shangjiaList'
						},
					]
				},
				{
					name: '资讯管理',
					icon: 'icon-common9',
					child:[
						{
							name:'保养资讯',
							url:'/index/newsList'
						},
					]
				},
			]
        }
    },
    getProjectName(){
        return {
            projectName: "极速”汽车美容与保养网站"
        } 
    }
}
export default config

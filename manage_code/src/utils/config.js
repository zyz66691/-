const config = {
    get() {
        return {
            url : process.env.VUE_APP_BASE_API_URL + process.env.VUE_APP_BASE_API + '/',
            name: process.env.VUE_APP_BASE_API,
            // 退出到首页链接
            indexUrl: 'http://localhost:8080/cl94086144/client/index.html'
        }
    },
    getProjectName(){
        return {
            projectName: "极速”汽车美容与保养网站"
        } 
    }
}
export default config

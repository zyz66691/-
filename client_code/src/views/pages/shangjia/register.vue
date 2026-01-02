<template>
	<div>
		<div class="register_view">
			<div class="outTitle_view">
				<div class="outTilte">{{projectName}}注册</div>
			</div>
			<el-form :model="registerForm" class="register_form">
				<div class="list_item">
					<div class="list_label">商家账号：</div>
					<input class="list_inp"
					 v-model="registerForm.shangjiazhanghao" 
					 placeholder="请输入商家账号"
					 type="text"
					 />
				</div>
				<div class="list_item">
					<div class="list_label">密码：</div>
					<input class="list_inp"
					 v-model="registerForm.mima" 
					 placeholder="请输入密码"
					 type="password"
					 />
				</div>
				<div class="list_item">
					<div class="list_label">确认密码：</div>
					<input class="list_inp" v-model="registerForm.mima2" type="password" placeholder="请输入确认密码" />
				</div>
				<div class="list_item">
					<div class="list_label">店铺名称：</div>
					<input class="list_inp"
					 v-model="registerForm.dianpumingcheng" 
					 placeholder="请输入店铺名称"
					 type="text"
					 />
				</div>
				<div class="list_item">
					<div class="list_label">店铺图片：</div>
					<div class="list_file_list">
						<uploads
							action="file/upload" 
							tip="请上传店铺图片" 
							:limit="3" 
							style="width: 100%;text-align: left;"
							:fileUrls="registerForm.dianputupian?registerForm.dianputupian:''" 
							@change="dianputupianUploadSuccess">
						</uploads>
					</div>
				</div>
				<div class="list_item">
					<div class="list_label">热线电话：</div>
					<input class="list_inp"
					 v-model="registerForm.rexiandianhua" 
					 placeholder="请输入热线电话"
					 type="text"
					 />
				</div>
				<div class="list_item">
					<div class="list_label">联系人：</div>
					<input class="list_inp"
					 v-model="registerForm.lianxiren" 
					 placeholder="请输入联系人"
					 type="text"
					 />
				</div>
				<div class="list_item">
					<div class="list_label">地区：</div>
					<input class="list_inp"
					 v-model="registerForm.diqu" 
					 placeholder="请输入地区"
					 type="text"
					 />
				</div>
				<div class="list_item">
					<div class="list_label">收藏数量：</div>
					<input class="list_inp"
					 v-model="registerForm.storeupnum" 
					 placeholder="请输入收藏数量"
					 type="text"
					 />
				</div>
				<div class="list_btn">
					<el-button class="register" type="success" @click="handleRegister">注册</el-button>
					<div class="r-login" @click="close">已有账号，直接登录</div>
				</div>
			</el-form>	
		</div>
	</div>
</template>
<script setup>
	import {
		ref,
		getCurrentInstance,
		nextTick,
	} from 'vue';
	const context = getCurrentInstance()?.appContext.config.globalProperties;
	const projectName = context?.$project.projectName
	//获取注册类型
	import { useRoute } from 'vue-router';
	const route = useRoute()
	const tableName = ref('shangjia')
	
	//公共方法
	const getUUID=()=> {
		return new Date().getTime();
	}
	
	const registerForm = ref({
         storeupnum: '0',
	})
	const init=()=>{
	}
    const dianputupianUploadSuccess=(fileUrls)=> {
        registerForm.value.dianputupian = fileUrls;
    }
	// 多级联动参数
	//注册按钮
	const handleRegister = () => {
		let url = tableName.value +"/register";
		if((!registerForm.value.shangjiazhanghao)){
			context?.$toolUtil.message(`商家账号不能为空`,'error')
			return false
		}
		if((!registerForm.value.mima)){
			context?.$toolUtil.message(`密码不能为空`,'error')
			return false
		}
		if(registerForm.value.mima!=registerForm.value.mima2){
			context?.$toolUtil.message('两次密码输入不一致','error')
			return false
		}
		if((!registerForm.value.dianpumingcheng)){
			context?.$toolUtil.message(`店铺名称不能为空`,'error')
			return false
		}
		if(registerForm.value.dianputupian!=null){
			registerForm.value.dianputupian = registerForm.value.dianputupian.replace(new RegExp(context?.$config.url,"g"),"");
		}
		if((!registerForm.value.rexiandianhua)){
			context?.$toolUtil.message(`热线电话不能为空`,'error')
			return false
		}
		if(registerForm.value.rexiandianhua&&(!context?.$toolUtil.isMobile(registerForm.value.rexiandianhua))){
			context?.$toolUtil.message(`热线电话应输入手机格式`,'error')
			return false
		}
		if((!registerForm.value.diqu)){
			context?.$toolUtil.message(`地区不能为空`,'error')
			return false
		}
		if(registerForm.value.storeupnum&&(!context?.$toolUtil.isIntNumer(registerForm.value.storeupnum))){
			context?.$toolUtil.message(`收藏数量应输入整数`,'error')
			return false
		}
		
		context?.$http({
			url:url,
			method:'post',
			data:registerForm.value
		}).then(res=>{
			context?.$toolUtil.message('注册成功','success', obj=>{
				context?.$router.push({
					path: "/login"
				});
			})
		})
	}
	//返回登录
	const close = () => {
		context?.$router.push({
			path: "/login"
		});
	}
	init()
</script>
<style lang="scss" scoped>
	.register_view {
		background-repeat: no-repeat;
		flex-direction: column;
		background-size: cover;
		background: url(http://clfile.zggen.cn/20231026/44d8b80d2f1243f9871ea9db30d2ab36.jpg);
		display: flex;
		min-height: 100vh;
		justify-content: center;
		align-items: center;
		position: relative;
		background-position: center center;
		// 标题盒子
		.outTitle_view {
			padding: 0px;
			margin: 20px 0 0;
			display: flex;
			align-items: center;
			.outTilte {
				border: 0px solid #fff;
				border-radius: 0px;
				padding: 10px 20px;
				color: #fff;
				font-size: 30px;
			}
		}
		// 表单盒子
		.register_form {
			border-radius: 0;
			padding: 130px 90px 150px;
			margin: 20px 0;
			background: url(http://clfile.zggen.cn/20231026/ddd5c86ce32c4aee99908cf1edb71e2a.png) no-repeat center top / 100% 100%;
			display: flex;
			width: 750px;
			justify-content: center;
			flex-wrap: wrap;
		}
		// item盒子
		.list_item {
			margin: 0 0 12px;
			display: flex;
			width: 80%;
			justify-content: flex-start;
			align-items: center;
			// label
			.list_label {
				width: 100px;
				font-size: 14px;
				box-sizing: border-box;
				text-align: right;
			}
			// 输入框
			:deep(.list_inp) {
				border: 1px solid #ddd;
				border-radius: 0px;
				padding: 0 10px;
				width: calc(100% - 120px);
				line-height: 36px;
				box-sizing: border-box;
				height: 36px;
				//去掉默认样式
				.el-input__wrapper{
					border: none;
					box-shadow: none;
					background: none;
					border-radius: 0;
					height: 100%;
					padding: 0;
				}
				.is-focus {
					box-shadow: none !important;
				}
			}
		}
		//图片上传样式
		.list_file_list  {
			//提示语
			:deep(.el-upload__tip){
				margin: 7px 0 0;
				color: #999;
				display: flex;
				font-size: 14px;
				justify-content: flex-start;
				align-items: center;
			}
			//外部盒子
			:deep(.el-upload--picture-card){
				border: 1px solid #ddd;
				cursor: pointer;
				background-color: #fff;
				border-radius: 0px;
				width: 160px;
				line-height: 70px;
				text-align: center;
				height: 60px;
				//图标
				.el-icon{
					color: #bbb;
					font-size: 32px;
				}
			}
			:deep(.el-upload-list__item) {
				border: 1px solid #ddd;
				cursor: pointer;
				background-color: #fff;
				border-radius: 0px;
				width: 160px;
				line-height: 70px;
				text-align: center;
				height: 60px;
			}
		}
		//按钮盒子
		.list_btn {
			margin: 20px 0 0;
			display: flex;
			width: 100%;
			justify-content: center;
			align-items: center;
			flex-wrap: wrap;
			//注册按钮
			.register {
					border: none;
					border-radius: 0px;
					color: #fff;
					background: linear-gradient(158deg, rgba(75,149,218,1) 49%, rgba(0,88,171,1) 100%);
					width: 260px;
					font-size: 16px;
					height: 40px;
			}
			//注册按钮悬浮样式
			.register:hover {
				border: none;
				border-radius: 0px;
				background: #cc0000;
				width: 250px;
				font-size: 16px;
				opacity: 1;
				height: 40px;
			}
			//已有账号
			.r-login {
				cursor: pointer;
				padding: 20px 0 0 80px;
				color: #999;
				width: 80%;
				font-size: 14px;
				text-align: right;
			}
		}
	}
</style>
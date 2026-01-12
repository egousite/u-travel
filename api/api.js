import http from './http.js'

// 首页 banner 
export const getBanner = () => {
	return http('/user/getBanner')
}

// 首页列表
export const getHomeList = () => {
	return http('/user/getHomeList')
}

// 推荐游玩项目
export const getProject = () => {
	return http('/detail/project')
}

// 项目详情信息（推荐游玩）
export const getProjectInfo = (id) => {
	return http('/project/info?id='+id)
}


// 我的喜欢
export const getList = () => {
	return http('/like/list')
}

// 登录
export const login = (data)=>{
	return http('/login',data,'POST')
}

// 获取用户信息
export const getUserInfo = ()=>{
	return http('/getUserInfo')
}
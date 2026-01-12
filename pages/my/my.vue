<template>
	<view class="my">
		<!-- 头部图标区域 -->
		<view class="header">
			<view class="icon-wrap">
				<view class="left">
					<uv-icon name="calendar" color="#fff" size="28"></uv-icon>
					<text>签到</text>
				</view>
				<view class="right">
					<uv-icon name="setting" color="#fff" size="28"></uv-icon>
					<uv-icon name="chat" color="#fff" size="28"></uv-icon>
				</view>
			</view>
		</view>
		<!-- 用户信息 -->
		<view class="user-wrap">
			<view class="userinfo">
				<view class="user" @click="handleLogin" v-if='!userInfo.nickName'>
					<view class="img-wrap">
						<image src="/static/ddbyc.jpg" mode=""></image>
					</view>
					<text>注册 / 登录</text>
				</view>
				<view class="user" @click="handleLogin" v-else>
					<view class="img-wrap">
						<image :src="userInfo.avatarUrl" mode=""></image>
					</view>
					<text>{{userInfo.nickName}}</text>
				</view>
				<view class="data-list">
					<view class="great item">
						<text>12</text>
						<text>点赞</text>
					</view>
					<view class="like item">
						<text>12</text>
						<text>喜欢</text>
					</view>
					<view class="look item">
						<text>12</text>
						<text>浏览</text>
					</view>
					<view class="collection item">
						<text>12</text>
						<text>收藏</text>
					</view>
				</view>
			</view>
		</view>
		<!-- 列表 -->
		<view class="operate-list">
			<uv-list class="list">
				<uv-list-item :border="true" :show-extra-icon="true" :extra-icon="{icon:'account',color:'gray',size:'22'}"
					title="个人信息" link rightText="修改信息" @click="handleChange"></uv-list-item>
				<uv-list-item :border="true" :show-extra-icon="true" :extra-icon="{icon:'car',color:'gray',size:'22'}"
					title="我的购物车" link rightText="查看购物车"></uv-list-item>
				<uv-list-item :border="true" :show-extra-icon="true" :extra-icon="{icon:'server-man',color:'gray',size:'22'}"
					title="用户反馈" link></uv-list-item>
				<uv-list-item :border="true" :show-extra-icon="true" :extra-icon="{icon:'email',color:'gray',size:'22'}"
					title="我的邮件" link></uv-list-item>
				<uv-list-item :border="true" :show-extra-icon="true" :extra-icon="{icon:'gift',color:'gray',size:'22'}"
					title="分享有礼" link></uv-list-item>
			</uv-list>
		</view>
		<!-- 弹出层 -->
		<view class="user-popup">
			<template>
				<view>
					<uv-popup ref="popup" mode="bottom" closeable round="20">
						<view class="content">
							<text class="p-title">获取您的昵称、头像</text>
							<view class="avatar-wrap">
								<text class="label">获取用户头像：</text>
								<button open-type="chooseAvatar" @chooseavatar="onChooseAvatar">
									<image :src="userInfo.avatarUrl"></image>
								</button>
							</view>
							<view class="nickname">
								<text class="label">获取用户昵称：</text>
								<input type="nickname" @input="onNickName" />
							</view>
							<button class="btn-sure" size="default" type="primary" @click="close">确定</button>
						</view>
					</uv-popup>
				</view>
			</template>
		</view>
	</view>
</template>

<script setup>
	import {
		onLoad
	} from '@dcloudio/uni-app'
	import {
		login,
		getUserInfo
	} from '../../api/api.js'
	import {
		ref,
		reactive,
		onMounted
	} from 'vue'

	// 获取 popup 组件实例
	const popup = ref(null)
	// 用户信息
	const userInfo = reactive({
		avatarUrl: '',
		nickName: ''
	})

	// 免登逻辑
	onLoad(async () => {
		const token = uni.getStorageSync('token')
		const userInfoData = uni.getStorageSync('userInfo')
		if (token && !userInfoData) {
			const {
				avatarUrl,
				nickName
			} = await getUserInfo()
			userInfo.avatarUrl = avatarUrl
			userInfo.nickName = nickName
		} else if (token && userInfoData) {
			const {
				avatarUrl,
				nickName
			} = JSON.parse(uni.getStorageSync('userInfo'))
			userInfo.avatarUrl = avatarUrl
			userInfo.nickName = nickName
		}
	})

	// 登录
	function handleLogin() {
		const tokenAlready = uni.getStorageSync('token')
		const userInfoAlready = uni.getStorageSync('userInfo')
		if (tokenAlready && !userInfoAlready) {
			popup.value.open()
		} else if(!tokenAlready && !userInfoAlready){
			uni.showModal({
				title: '温馨提示',
				content: '请授权微信登录后，再使用小程序',
				success(res) {
					if (res.confirm) {
						uni.login({
							success: async (res) => {
								// 根据登录成功后，获取 code ，调用 后台 login api ，获取 token
								const {
									token
								} = await login({
									code: res.code
								})
								// 缓存 token
								uni.setStorageSync('token', token)
								// 根据 token 获取用户信息，调用后台api
								const {
									avatarUrl,
									nickName
								} = await getUserInfo()
								userInfo.avatarUrl = avatarUrl
								userInfo.nickName = nickName
								// 打开弹出层，获取用户微信头像、昵称
								popup.value.open()
							}
						})
					}
				},
				fail(err) {
					console.log(err, 'fail');
				}
			})
		}
	}

	// 关闭弹出层
	function close() {
		// 缓存用户头像、昵称
		uni.setStorageSync('userInfo', JSON.stringify(userInfo))
		// 关闭弹出层
		popup.value.close()
	}
	// 获取微信头像
	function onChooseAvatar(e) {
		userInfo.avatarUrl = e.detail.avatarUrl
	}
	// 获取微信昵称
	function onNickName(e) {
		userInfo.nickName = e.detail.value
	}
	// 修改信息
	function handleChange(){
		popup.value.open()
	}
</script>

<style lang="scss" scoped>
	.my {
		position: relative;
		background-color: #f4f4f4;
		height: 100vh;

		.header {
			background-color: #51a7f8;
			height: 420rpx;
			padding: 40rpx 20rpx;
			box-sizing: border-box;
			border-radius: 0 0 160rpx 160rpx;

			.icon-wrap {
				display: flex;
				justify-content: space-between;
				height: 60rpx;

				.left {
					display: flex;
					color: #fff;
					align-items: center;
				}

				.right {
					width: 200rpx;
					display: flex;
					align-items: center;
					justify-content: space-evenly;
				}
			}
		}

		.user-wrap {
			position: absolute;
			top: 110rpx;
			height: 320rpx;
			width: 100%;
			padding: 20rpx;
			box-sizing: border-box;

			.userinfo {
				height: 300rpx;
				padding: 30rpx;
				box-sizing: border-box;
				border-radius: 32rpx;
				background-color: #fff;
				box-shadow: 0 0 10rpx 1rpx #ddd;

				.user {
					display: flex;
					align-items: center;

					.img-wrap {
						width: 100rpx;
						height: 100rpx;
						overflow: hidden;
						margin-right: 20rpx;

						image {
							width: 100%;
							height: 100%;
							border-radius: 50%;
						}
					}

					text {
						font-weight: 800;
					}
				}

				.data-list {
					display: flex;
					justify-content: space-around;
					align-items: center;
					margin-top: 40rpx;

					.item {
						display: flex;
						flex-direction: column;
						font-size: 36rpx;

						text:nth-child(1) {
							font-weight: 800;
						}

						text:nth-child(2) {
							color: #bcbebe;
							font-size: 28rpx;
						}
					}
				}
			}
		}

		.operate-list {
			margin: 60rpx 20rpx;

			// background-color: #f4f4f4;
			.list {

				// background-color: red;
				.o-item {
					margin-bottom: 10rpx;
					// background-color: #f4f4f4 !important;
				}
			}
		}

		.user-popup {
			.content {
				padding: 30rpx;

				.p-title {
					display: block;
					font-size: 38rpx;
					text-align: center;
					padding: 20rpx;
				}

				.avatar-wrap {
					display: flex;
					align-items: center;
					height: 130rpx;
					font-size: 32rpx;

					.label {}

					button {
						width: 80rpx;
						height: 80rpx;
						margin: 0;
						padding: 0;

						image {
							width: 100%;
							height: 100%;
						}
					}
				}

				.nickname {
					display: flex;
					align-items: center;
					height: 130rpx;
					font-size: 32rpx;
					margin-bottom: 50rpx;
				}
			}
		}

	}
</style>
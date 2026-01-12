<template>
	<view class="recommend">
		<view class="list">
			<view v-for="(item, index) in likeList"
				:key="item.id"
				class="item"
				>
				<view class="top">
					<view class="tag">喜欢</view>
					<image class="img" :src="item.img"  :lazy-load="true"></image>
				</view>
				<view class="bottom">
					<view class="tit">
						<text class="value">{{item.title}}</text>
					</view>
					<view class="desc">
						<text class="value">{{item.introduce}}</text>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
	import { getList } from '../../api/api.js'
	import { onLoad,onReachBottom } from "@dcloudio/uni-app"
	import { ref } from 'vue'
	const likeList = ref({})
	onLoad(async()=>{
		likeList.value = await getList()
	})
	
	onReachBottom(()=>{
		const max = likeList.value.length
		const min = 0
		for(let i = 0 ; i < 10; i++ ){
			const index = Math.floor(Math.random() * (max-min) + min)
			likeList.value.push(likeList.value[index])
		}
	})
</script>

<style lang="scss" scoped>
	.recommend{
		margin-bottom: 30rpx;
		font-weight: 600;
		padding: 20rpx;

		.list{
			display: flex;
			flex-wrap: wrap;
			justify-content: space-between;
			.item{
				width: 48%;
				background-color: #fff;
				border-radius: 32rpx 32rpx 0 0;
				margin-bottom: 20rpx;
				overflow: hidden;
				box-shadow: 0 0 10rpx 0 #b9b9b9;
				.top{
					position: relative;
					height: 70%;
					border-radius: 32rpx 32rpx 0 0;
					height: 250rpx;
					overflow: hidden;
					.tag {
						position: absolute;
						right: 0;
						top:0;
						width: 90rpx;
						height: 40rpx;
						z-index: 1;
						background-color: #e76329;
						border-radius: 0 0 0 32rpx;
						color: #fff;
						font-size: 24rpx;
						text-align: center;
						
					}
					.img{
						width: 100%;
						height: 100%;
					}
				}
				.bottom{
					padding: 10rpx 20rpx;
					.tit{
						font-size: 28rpx;
						font-weight: 800;
						margin-bottom: 10rpx;
					}
					.desc{
						font-size: 26rpx;
						color: #b9b9b9;
						display: -webkit-box;
						-webkit-box-orient: vertical;
						-webkit-line-clamp: 2;  /* 限制显示行数 */
						overflow: hidden;
						text-overflow: ellipsis;
					}
				}
			}
		}
	}
			
			
</style>
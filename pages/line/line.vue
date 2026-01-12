<template>
	<view class="line-wrap">
		<view class="map-wrap">
			<map v-if="detail.id" :latitude="detail.location[0]" :longitude="detail.location[1]" :markers="detail.markers"></map>
		</view>
		<view class="cur-travel">
			<text>当前游玩项目：{{detail.title}}</text>
		</view>
		<view class="mark">
			<text>项目推荐：</text>
			<uv-rate :count="count" v-model="detail.count"></uv-rate>
		</view>
		<view class="swiper-other">
			<uv-scroll-list :indicator="true" indicatorColor="#fff0f0" indicatorActiveColor="#f56c6c">
					<view v-for="(item, index) in detail.other" :key="index">
						<image class="img" :src="item.url" mode="heightFix"></image>
						<text class="title">{{item.name}}</text>
					</view>
				</uv-scroll-list>
		</view>
	</view>
</template>

<script setup>
	import {getProjectInfo} from '../../api/api.js'
	import {onLoad} from '@dcloudio/uni-app'
	import {ref} from 'vue'
	// 坐标经纬度
	const detail = ref({})
	// 评分
	const count = ref(5)

	onLoad(async(options)=>{
		// 获取路线信息
		const res = await getProjectInfo(options.id)
		detail.value= res
	})
</script>

<style lang="scss" scoped>
.line-wrap{
	.map-wrap{
		map{
			width: 100%;
			height: 888rpx;
		}		
	}
	.cur-travel{
		padding: 20rpx;
		padding-bottom: 0;
		text{	
			font-size: 32rpx;
			font-weight: 800;
		}
	}
	.mark{
		display: flex;
		font-size: 24rpx;
		padding: 20rpx ;
	}
	.swiper-other{
		padding: 20rpx;
		.img{
			width: 320rpx;
			height: 200rpx;
			border-radius: 6rpx;
			margin-right: 30rpx;
		}
		.title{
			font-size: 26rpx;
			text-align: center;
		}
	}
}
</style>
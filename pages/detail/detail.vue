<template>
	<view class="detail-content">
		<image :src="detail.img" alt="" srcset="" class="img" mode="widthFix"></image>
		<view class="content">
			<view class="title">
				<text>{{detail.title}}</text>
				<view class="tip">5A级景区</view>
			</view>
			<view class="intro">
				<p class="p"><span class="span">景区简介：</span>{{detail.introduce}}</p>
			</view>
			<view class="times">
				<p class="p">开放时间：<span class="span">{{detail.times}}</span></p>
			</view>
			<view class="recommend">
				<text class="title">游玩推荐</text>
				<view class="list">
					<view v-for="(item, index) in recommendList"
						:key="item.id"
						class="item"
						@click="gotoLine(item.id)"
						>
						<view class="top">
							<view v-if="item.tag" class="tag">
								{{item.tag}}
							</view>
							<image class="img" :src="item.url" mode="widthFix" :lazy-load="true"></image>
						</view>
						<view class="bottom">
							<view class="tit">
								<text class="value">{{item.title}}</text>
							</view>
							<view class="desc">
								<uv-icon name="map" color="#b9b9b9"></uv-icon>
								<text class="value">{{item.desc}}</text>
							</view>
						</view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
	import {onLoad} from '@dcloudio/uni-app'
	import {ref} from 'vue'
	import {getProject} from '@/api/api.js'
	
	let detail = ref({})
	let recommendList = ref({})
	onLoad(async(options)=>{
		detail.value = JSON.parse(options.data)		
		recommendList.value =  await getProject()
	})
	
	// 跳转到路线页
	function gotoLine(id){
		uni.navigateTo({
			url:'/pages/line/line?id='+id
		})
	}

</script>

<style lang="scss" scoped>
	.detail-content{
		position: relative;
		.img{
			width: 100%;
			height: auto;
		}
		
		.content{
			position: absolute;
			top:520rpx;
			width: 100%;
			padding: 30rpx;
			background-color: #fff;
			border-radius: 32rpx 32rpx 0 0;
			box-sizing: border-box;
			.title{
				display: flex;
				align-items: center;
				font-size: 36rpx;
				font-weight: 600;
				margin-bottom: 30rpx;
				.tip{
					margin-left: 20rpx;
					padding: 6rpx 12rpx;
					font-size: 20rpx;
					border-radius: 30rpx;
					color:#fff;
					background-color: #5a98fa;
				}
			}
						
			.intro{
				display: flex;
				font-size: 28rpx;
				font-weight: 600;
				margin-bottom: 30rpx;
				.p{
					color: #b9b9b9;
					line-height: 1.5;
					.span{
						color: #000;
					}
				}
				
			}
			
			.times{
				font-size: 28rpx;
				font-weight: 600;
				margin-bottom: 30rpx;
				.span{
					color: #b9b9b9;
				}
			}
			
			.recommend{
				margin-bottom: 30rpx;
				font-weight: 600;
				.title{
					margin-bottom: 30rpx;
					font-weight: 600;
					font-size: 36rpx;
				}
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
							height: 200rpx;
							overflow: hidden;
							.tag {
								position: absolute;
								left: 0;
								top:0;
								width: 90rpx;
								height: 36rpx;
								z-index: 1;
								background-color: #f1ae84;
								border-radius: 0 0 32rpx 0;
								color: #fff;
								font-size: 24rpx;
								text-align: center;
								
							}
							.img{
								height: 100%;
							}
						}
						.bottom{
							padding: 10rpx 20rpx;
							.tit{
								font-size: 26rpx;
								margin-bottom: 10rpx;
							}
							.desc{
								display: flex;
								font-size: 26rpx;
								color: #b9b9b9;
							}
						}
					}
				}
			}
		}
	}
</style>

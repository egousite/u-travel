<template>
	<view class="content">
		<view class="search">
			<uv-search placeholder="请输入搜索内容" v-model="keyword" bg-color="#e3e3e3"></uv-search>
		</view>
		<view class="swiper-content">
			<uv-swiper v-if="bannerList.length" :list="bannerList" keyName="image" showTitle height="200" radius="8" autoplay></uv-swiper>
		</view>
		<view class="notice">
			<uv-notice-bar text="数据仅为示例,非真实数据." bgColor="#f1f1f1"></uv-notice-bar>
		</view>
		<view class="waterfall">
			<uv-waterfall ref="waterfall"
				v-model="list"
				:add-time="10"
				:left-gap="leftGap"
				:right-gap="rightGap"
				:column-gap="columnGap"
				@changeList="changeList">
				<!-- 第一列数据 -->
				<template v-slot:list1>
					<!-- 为了磨平部分平台的BUG，必须套一层view -->
					<view>
						<view v-for="(item, index) in list1"
							:key="item.id"
							class="waterfall-item"
							@click="gotoDetail(item)"
							>
							<view class="waterfall-item__image" :style="[imageStyle(item)]">
								<view v-if="item.dot" class="dot">
									{{item.isDot}}
								</view>
								<image class="img" :src="item.img" mode="widthFix" :lazy-load="true"></image>
							</view>
							<view class="waterfall-item__ft">
								<view class="waterfall-item__ft__title">
									<text class="value">{{item.title}}</text>
								</view>
								<view class="waterfall-item__ft__desc uv-line-2">
									<text class="value">{{item.times}}</text>
								</view>
								<view class="tag">
									<text class="tag1">{{item.tag[0]}}</text>
									<text class="tag2">{{item.tag[1]}}</text>
								</view>
							</view>
						</view>
					</view>
				</template>
				<!-- 第二列数据 -->
				<template v-slot:list2>
					<!-- 为了磨平部分平台的BUG，必须套一层view -->
					<view>
						<view v-for="(item, index) in list2"
							:key="item.id"
							class="waterfall-item"
							@click="gotoDetail(item)"
							>
							<view class="waterfall-item__image" :style="[imageStyle(item)]">
								<view v-if="item.dot" class="dot">
									{{item.isDot}}
								</view>
								<image class="img" :src="item.img" mode="widthFix" :lazy-load="true"></image>
							</view>
							<view class="waterfall-item__ft">
								<view class="waterfall-item__ft__title">
									<text class="value">{{item.title}}</text>
								</view>
								<view class="waterfall-item__ft__desc uv-line-2">
									<text class="value">{{item.times}}</text>
								</view>
								<view class="tag">
									<text class="tag1">{{item.tag[0]}}</text>
									<text class="tag2">{{item.tag[1]}}</text>
								</view>
							</view>
						</view>
					</view>
				</template>
			</uv-waterfall>
		</view>
	</view>
</template>

<script setup>
	import { ref } from 'vue'
	import { onLoad,onReachBottom } from '@dcloudio/uni-app'
	import { getBanner,getHomeList } from '../../api/api.js'
	
	// 搜索关键字
	let keyword = ref('')
	// 轮播 banner 图
	const bannerList = ref([])
	
	// 瀑布流
	const uWaterfallRef = ref(null);
	const loadStatus = ref('loadmore');
	onLoad(async () => {
		try {
			// 首页 banner
			const res = await getBanner()
			bannerList.value = res.bannerList
			
		} catch (error) {
			//TODO handle the exception
		}
	})
	// 跳转到 详情页
	const gotoDetail = (item)=>{
		uni.navigateTo({
			url: '/pages/detail/detail?data='+JSON.stringify(item)
		});
	}

</script>

<script>
	import { guid } from '@/uni_modules/uv-ui-tools/libs/function/index.js'
	import { getBanner,getHomeList } from '../../api/api.js'
	export default {
		data() {
			return {
				list: [],// 瀑布流全部数据
				list1: [],// 瀑布流第一列数据
				list2: [],// 瀑布流第二列数据
				leftGap: 10,
				rightGap: 10,
				columnGap: 10
			}
		},
		computed: {
			imageStyle(item) {
				return item=>{
					const v = uni.upx2px(750) - this.leftGap - this.rightGap - this.columnGap;
					const w = v/2;
					const rate = w / item.w;
					const h = rate* item.h;
					return {
						width: w + 'px',
						height: h + 'px'
					}
				}
			}
		},
		async onLoad() {
			const lists = await getHomeList()
			this.list = lists;
		},
		// 模拟触底请求数据
		onReachBottom(){
			const max = this.list.length
			const min = 0
			for(let i = 0 ; i < 10; i++ ){
				const index = Math.floor(Math.random() * (max-min) + min)
				this.list.push(this.list[index])
			}
		},
		methods: {
			// 这点非常重要：e.name在这里返回是list1或list2，要手动将数据追加到相应列
			changeList(e){
				this[e.name].push(e.value);
			},
		}
	}
</script>
<style>
	/* page不能写带scope的style标签中，否则无效 */
	page {
		background: #f1f1f1;
	}
</style>
<style scoped lang="scss">
	// @import '@/uni_modules/uv-ui-tools/libs/css/variable.scss';
	.content{		
		// padding: 20rpx;
		.search{
			padding: 20rpx;
		}
		.swiper-content{
			padding: 20rpx;
		}
		.notice{
			margin-top: 10rpx;
		}
		.waterfall{
				$show-lines: 1;
				@import '@/uni_modules/uv-ui-tools/libs/css/variable.scss';
				.waterfall-item {
					overflow: hidden;
					margin-top: 10px;
					border-radius: 6px;
					background-color: #fff;
					box-sizing: border-box;
				}
				.waterfall-item__image{
					position: relative;
					.img{
						width: 100%;
					}
					.dot{
						width: 60rpx;
						background-color: #c04547;
						color: #fff;
						position: absolute;
						top: 6rpx;
						right: 6rpx;
						font-size: 22rpx;
						border-radius: 6px;
						text-align: center;
						padding: 1rpx;
					}
				}
				.waterfall-item__ft {
					padding: 20rpx;
					background: #fff;
					&__title {
						margin-bottom: 10rpx;
						line-height: 48rpx;
						font-weight: 700;
						.value {
							font-size: 32rpx;
							color: #303133;
						}
					}
					&__desc .value {
						font-size: 26rpx;
						color: #c5c3c6;
					}
					&__btn {
						padding: 10px 0;
					}
					.tag{						
						font-size: 22rpx;
						margin-top: 20rpx;
						.tag1{
							border-radius: 16rpx;
							padding: 0 6rpx;
							border: 1px solid #fcd38d;
							color: #fcd38d;
							margin-right: 10rpx;
						}
						.tag2{
							color: #70a4d7;
							border: 1px solid #70a4d7;
							border-radius: 16rpx;
							padding: 0 6rpx;
						}
					}
				}
		}
	}
</style>
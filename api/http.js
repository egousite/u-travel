const baseURL = 'https://m1.apifoxmock.com/m1/4728220-0-default/api'

// 封装 http 请求
export default function http(url, data = {}, method = 'GET') {
	// 对外支持链式调用
	return new Promise((resolve, reject) => {
		// 调用 uni-app 请求方法
		uni.request({
			url: baseURL + url,
			method: method,
			data,
			header: {
				'token': uni.getStorageSync('token') || ''
			},
			success: res => {
				// 处理成功的返回
				// 开发者服务器返回的 HTTP 状态码
				if (res.statusCode == 200) {
					if (res.data.code == 1) {
						resolve(res.data.data)
					} else if (res.data.code == 0) {
						uni.showToast({
							title: res.data.msg,
							icon: 'none'
						})
						reject(res.data.msg)
					}
				}
			},
			fail: err => {
				// 处理失败
				uni.showToast({
					title: '服务器请求异常',
					icon: 'none'
				})
				// reject(err.msg)
			}
		})
	})
}
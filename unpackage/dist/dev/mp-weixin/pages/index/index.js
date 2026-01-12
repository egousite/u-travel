"use strict";
const common_vendor = require("../../common/vendor.js");
require("../../uni_modules/uv-ui-tools/libs/function/index.js");
const api_api = require("../../api/api.js");
if (!Array) {
  const _easycom_uv_search2 = common_vendor.resolveComponent("uv-search");
  const _easycom_uv_swiper2 = common_vendor.resolveComponent("uv-swiper");
  const _easycom_uv_notice_bar2 = common_vendor.resolveComponent("uv-notice-bar");
  const _easycom_uv_waterfall2 = common_vendor.resolveComponent("uv-waterfall");
  (_easycom_uv_search2 + _easycom_uv_swiper2 + _easycom_uv_notice_bar2 + _easycom_uv_waterfall2)();
}
const _easycom_uv_search = () => "../../uni_modules/uv-search/components/uv-search/uv-search.js";
const _easycom_uv_swiper = () => "../../uni_modules/uv-swiper/components/uv-swiper/uv-swiper.js";
const _easycom_uv_notice_bar = () => "../../uni_modules/uv-notice-bar/components/uv-notice-bar/uv-notice-bar.js";
const _easycom_uv_waterfall = () => "../../uni_modules/uv-waterfall/components/uv-waterfall/uv-waterfall.js";
if (!Math) {
  (_easycom_uv_search + _easycom_uv_swiper + _easycom_uv_notice_bar + _easycom_uv_waterfall)();
}
const __default__ = {
  data() {
    return {
      list: [],
      // 瀑布流全部数据
      list1: [],
      // 瀑布流第一列数据
      list2: [],
      // 瀑布流第二列数据
      leftGap: 10,
      rightGap: 10,
      columnGap: 10
    };
  },
  computed: {
    imageStyle(item) {
      return (item2) => {
        const v = common_vendor.index.upx2px(750) - this.leftGap - this.rightGap - this.columnGap;
        const w = v / 2;
        const rate = w / item2.w;
        const h = rate * item2.h;
        return {
          width: w + "px",
          height: h + "px"
        };
      };
    }
  },
  async onLoad() {
    const lists = await api_api.getHomeList();
    this.list = lists;
  },
  // 模拟触底请求数据
  onReachBottom() {
    const max = this.list.length;
    const min = 0;
    for (let i = 0; i < 10; i++) {
      const index = Math.floor(Math.random() * (max - min) + min);
      this.list.push(this.list[index]);
    }
  },
  methods: {
    // 这点非常重要：e.name在这里返回是list1或list2，要手动将数据追加到相应列
    changeList(e) {
      this[e.name].push(e.value);
    }
  }
};
const _sfc_main = /* @__PURE__ */ Object.assign(__default__, {
  __name: "index",
  setup(__props) {
    let keyword = common_vendor.ref("");
    const bannerList = common_vendor.ref([]);
    common_vendor.ref(null);
    common_vendor.ref("loadmore");
    common_vendor.onLoad(async () => {
      try {
        const res = await api_api.getBanner();
        bannerList.value = res.bannerList;
      } catch (error) {
      }
    });
    const gotoDetail = (item) => {
      common_vendor.index.navigateTo({
        url: "/pages/detail/detail?data=" + JSON.stringify(item)
      });
    };
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.o(($event) => common_vendor.isRef(keyword) ? keyword.value = $event : keyword = $event),
        b: common_vendor.p({
          placeholder: "请输入搜索内容",
          ["bg-color"]: "#e3e3e3",
          modelValue: common_vendor.unref(keyword)
        }),
        c: bannerList.value.length
      }, bannerList.value.length ? {
        d: common_vendor.p({
          list: bannerList.value,
          keyName: "image",
          showTitle: true,
          height: "200",
          radius: "8",
          autoplay: true
        })
      } : {}, {
        e: common_vendor.p({
          text: "数据仅为示例,非真实数据.",
          bgColor: "#f1f1f1"
        }),
        f: common_vendor.f(_ctx.list1, (item, index, i0) => {
          return common_vendor.e({
            a: item.dot
          }, item.dot ? {
            b: common_vendor.t(item.isDot)
          } : {}, {
            c: item.img,
            d: common_vendor.s(_ctx.imageStyle(item)),
            e: common_vendor.t(item.title),
            f: common_vendor.t(item.times),
            g: common_vendor.t(item.tag[0]),
            h: common_vendor.t(item.tag[1]),
            i: item.id,
            j: common_vendor.o(($event) => gotoDetail(item), item.id)
          });
        }),
        g: common_vendor.f(_ctx.list2, (item, index, i0) => {
          return common_vendor.e({
            a: item.dot
          }, item.dot ? {
            b: common_vendor.t(item.isDot)
          } : {}, {
            c: item.img,
            d: common_vendor.s(_ctx.imageStyle(item)),
            e: common_vendor.t(item.title),
            f: common_vendor.t(item.times),
            g: common_vendor.t(item.tag[0]),
            h: common_vendor.t(item.tag[1]),
            i: item.id,
            j: common_vendor.o(($event) => gotoDetail(item), item.id)
          });
        }),
        h: common_vendor.sr("waterfall", "1cf27b2a-3"),
        i: common_vendor.o(_ctx.changeList),
        j: common_vendor.o(($event) => _ctx.list = $event),
        k: common_vendor.p({
          ["add-time"]: 10,
          ["left-gap"]: _ctx.leftGap,
          ["right-gap"]: _ctx.rightGap,
          ["column-gap"]: _ctx.columnGap,
          modelValue: _ctx.list
        })
      });
    };
  }
});
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-1cf27b2a"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/index.js.map

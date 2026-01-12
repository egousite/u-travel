"use strict";
const common_vendor = require("../../common/vendor.js");
const api_api = require("../../api/api.js");
if (!Array) {
  const _easycom_uv_rate2 = common_vendor.resolveComponent("uv-rate");
  const _easycom_uv_scroll_list2 = common_vendor.resolveComponent("uv-scroll-list");
  (_easycom_uv_rate2 + _easycom_uv_scroll_list2)();
}
const _easycom_uv_rate = () => "../../uni_modules/uv-rate/components/uv-rate/uv-rate.js";
const _easycom_uv_scroll_list = () => "../../uni_modules/uv-scroll-list/components/uv-scroll-list/uv-scroll-list.js";
if (!Math) {
  (_easycom_uv_rate + _easycom_uv_scroll_list)();
}
const _sfc_main = {
  __name: "line",
  setup(__props) {
    const detail = common_vendor.ref({});
    const count = common_vendor.ref(5);
    common_vendor.onLoad(async (options) => {
      const res = await api_api.getProjectInfo(options.id);
      detail.value = res;
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: detail.value.id
      }, detail.value.id ? {
        b: detail.value.location[0],
        c: detail.value.location[1],
        d: detail.value.markers
      } : {}, {
        e: common_vendor.t(detail.value.title),
        f: common_vendor.o(($event) => detail.value.count = $event),
        g: common_vendor.p({
          count: count.value,
          modelValue: detail.value.count
        }),
        h: common_vendor.f(detail.value.other, (item, index, i0) => {
          return {
            a: item.url,
            b: common_vendor.t(item.name),
            c: index
          };
        }),
        i: common_vendor.p({
          indicator: true,
          indicatorColor: "#fff0f0",
          indicatorActiveColor: "#f56c6c"
        })
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-f29b02c7"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/line/line.js.map

"use strict";
const common_vendor = require("../../common/vendor.js");
const api_api = require("../../api/api.js");
if (!Array) {
  const _easycom_uv_icon2 = common_vendor.resolveComponent("uv-icon");
  _easycom_uv_icon2();
}
const _easycom_uv_icon = () => "../../uni_modules/uv-icon/components/uv-icon/uv-icon.js";
if (!Math) {
  _easycom_uv_icon();
}
const _sfc_main = {
  __name: "detail",
  setup(__props) {
    let detail = common_vendor.ref({});
    let recommendList = common_vendor.ref({});
    common_vendor.onLoad(async (options) => {
      detail.value = JSON.parse(options.data);
      recommendList.value = await api_api.getProject();
    });
    function gotoLine(id) {
      common_vendor.index.navigateTo({
        url: "/pages/line/line?id=" + id
      });
    }
    return (_ctx, _cache) => {
      return {
        a: common_vendor.unref(detail).img,
        b: common_vendor.t(common_vendor.unref(detail).title),
        c: common_vendor.t(common_vendor.unref(detail).introduce),
        d: common_vendor.t(common_vendor.unref(detail).times),
        e: common_vendor.f(common_vendor.unref(recommendList), (item, index, i0) => {
          return common_vendor.e({
            a: item.tag
          }, item.tag ? {
            b: common_vendor.t(item.tag)
          } : {}, {
            c: item.url,
            d: common_vendor.t(item.title),
            e: "eca06f3c-0-" + i0,
            f: common_vendor.t(item.desc),
            g: item.id,
            h: common_vendor.o(($event) => gotoLine(item.id), item.id)
          });
        }),
        f: common_vendor.p({
          name: "map",
          color: "#b9b9b9"
        })
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-eca06f3c"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/detail/detail.js.map

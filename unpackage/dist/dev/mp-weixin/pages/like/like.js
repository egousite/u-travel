"use strict";
const common_vendor = require("../../common/vendor.js");
const api_api = require("../../api/api.js");
const _sfc_main = {
  __name: "like",
  setup(__props) {
    const likeList = common_vendor.ref({});
    common_vendor.onLoad(async () => {
      likeList.value = await api_api.getList();
    });
    common_vendor.onReachBottom(() => {
      const max = likeList.value.length;
      const min = 0;
      for (let i = 0; i < 10; i++) {
        const index = Math.floor(Math.random() * (max - min) + min);
        likeList.value.push(likeList.value[index]);
      }
    });
    return (_ctx, _cache) => {
      return {
        a: common_vendor.f(likeList.value, (item, index, i0) => {
          return {
            a: item.img,
            b: common_vendor.t(item.title),
            c: common_vendor.t(item.introduce),
            d: item.id
          };
        })
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-03e14ebf"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/like/like.js.map

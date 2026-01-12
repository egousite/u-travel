"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const api_api = require("../../api/api.js");
if (!Array) {
  const _easycom_uv_icon2 = common_vendor.resolveComponent("uv-icon");
  const _easycom_uv_list_item2 = common_vendor.resolveComponent("uv-list-item");
  const _easycom_uv_list2 = common_vendor.resolveComponent("uv-list");
  const _easycom_uv_popup2 = common_vendor.resolveComponent("uv-popup");
  const _component_template = common_vendor.resolveComponent("template");
  (_easycom_uv_icon2 + _easycom_uv_list_item2 + _easycom_uv_list2 + _easycom_uv_popup2 + _component_template)();
}
const _easycom_uv_icon = () => "../../uni_modules/uv-icon/components/uv-icon/uv-icon.js";
const _easycom_uv_list_item = () => "../../uni_modules/uv-list/components/uv-list-item/uv-list-item.js";
const _easycom_uv_list = () => "../../uni_modules/uv-list/components/uv-list/uv-list.js";
const _easycom_uv_popup = () => "../../uni_modules/uv-popup/components/uv-popup/uv-popup.js";
if (!Math) {
  (_easycom_uv_icon + _easycom_uv_list_item + _easycom_uv_list + _easycom_uv_popup)();
}
const _sfc_main = {
  __name: "my",
  setup(__props) {
    const popup = common_vendor.ref(null);
    const userInfo = common_vendor.reactive({
      avatarUrl: "",
      nickName: ""
    });
    common_vendor.onLoad(async () => {
      const token = common_vendor.index.getStorageSync("token");
      const userInfoData = common_vendor.index.getStorageSync("userInfo");
      if (token && !userInfoData) {
        const {
          avatarUrl,
          nickName
        } = await api_api.getUserInfo();
        userInfo.avatarUrl = avatarUrl;
        userInfo.nickName = nickName;
      } else if (token && userInfoData) {
        const {
          avatarUrl,
          nickName
        } = JSON.parse(common_vendor.index.getStorageSync("userInfo"));
        userInfo.avatarUrl = avatarUrl;
        userInfo.nickName = nickName;
      }
    });
    function handleLogin() {
      const tokenAlready = common_vendor.index.getStorageSync("token");
      const userInfoAlready = common_vendor.index.getStorageSync("userInfo");
      if (tokenAlready && !userInfoAlready) {
        popup.value.open();
      } else if (!tokenAlready && !userInfoAlready) {
        common_vendor.index.showModal({
          title: "温馨提示",
          content: "请授权微信登录后，再使用小程序",
          success(res) {
            if (res.confirm) {
              common_vendor.index.login({
                success: async (res2) => {
                  const {
                    token
                  } = await api_api.login({
                    code: res2.code
                  });
                  common_vendor.index.setStorageSync("token", token);
                  const {
                    avatarUrl,
                    nickName
                  } = await api_api.getUserInfo();
                  userInfo.avatarUrl = avatarUrl;
                  userInfo.nickName = nickName;
                  popup.value.open();
                }
              });
            }
          },
          fail(err) {
            common_vendor.index.__f__("log", "at pages/my/my.vue:171", err, "fail");
          }
        });
      }
    }
    function close() {
      common_vendor.index.setStorageSync("userInfo", JSON.stringify(userInfo));
      popup.value.close();
    }
    function onChooseAvatar(e) {
      userInfo.avatarUrl = e.detail.avatarUrl;
    }
    function onNickName(e) {
      userInfo.nickName = e.detail.value;
    }
    function handleChange() {
      popup.value.open();
    }
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.p({
          name: "calendar",
          color: "#fff",
          size: "28"
        }),
        b: common_vendor.p({
          name: "setting",
          color: "#fff",
          size: "28"
        }),
        c: common_vendor.p({
          name: "chat",
          color: "#fff",
          size: "28"
        }),
        d: !userInfo.nickName
      }, !userInfo.nickName ? {
        e: common_assets._imports_0,
        f: common_vendor.o(handleLogin)
      } : {
        g: userInfo.avatarUrl,
        h: common_vendor.t(userInfo.nickName),
        i: common_vendor.o(handleLogin)
      }, {
        j: common_vendor.o(handleChange),
        k: common_vendor.p({
          border: true,
          ["show-extra-icon"]: true,
          ["extra-icon"]: {
            icon: "account",
            color: "gray",
            size: "22"
          },
          title: "个人信息",
          link: true,
          rightText: "修改信息"
        }),
        l: common_vendor.p({
          border: true,
          ["show-extra-icon"]: true,
          ["extra-icon"]: {
            icon: "car",
            color: "gray",
            size: "22"
          },
          title: "我的购物车",
          link: true,
          rightText: "查看购物车"
        }),
        m: common_vendor.p({
          border: true,
          ["show-extra-icon"]: true,
          ["extra-icon"]: {
            icon: "server-man",
            color: "gray",
            size: "22"
          },
          title: "用户反馈",
          link: true
        }),
        n: common_vendor.p({
          border: true,
          ["show-extra-icon"]: true,
          ["extra-icon"]: {
            icon: "email",
            color: "gray",
            size: "22"
          },
          title: "我的邮件",
          link: true
        }),
        o: common_vendor.p({
          border: true,
          ["show-extra-icon"]: true,
          ["extra-icon"]: {
            icon: "gift",
            color: "gray",
            size: "22"
          },
          title: "分享有礼",
          link: true
        }),
        p: userInfo.avatarUrl,
        q: common_vendor.o(onChooseAvatar),
        r: common_vendor.o(onNickName),
        s: common_vendor.o(close),
        t: common_vendor.sr(popup, "2f1ef635-9", {
          "k": "popup"
        }),
        v: common_vendor.p({
          mode: "bottom",
          closeable: true,
          round: "20"
        })
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-2f1ef635"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/my/my.js.map

"use strict";
const uni_modules_uvUiTools_libs_mixin_mpMixin = require("../../../uv-ui-tools/libs/mixin/mpMixin.js");
const uni_modules_uvUiTools_libs_mixin_mixin = require("../../../uv-ui-tools/libs/mixin/mixin.js");
const uni_modules_uvWaterfall_components_uvWaterfall_props = require("./props.js");
const common_vendor = require("../../../../common/vendor.js");
const _sfc_main = {
  name: "uv-waterfall",
  mixins: [uni_modules_uvUiTools_libs_mixin_mpMixin.mpMixin, uni_modules_uvUiTools_libs_mixin_mixin.mixin, uni_modules_uvWaterfall_components_uvWaterfall_props.props],
  data() {
    return {
      list1: [],
      list2: [],
      list3: [],
      list4: [],
      list5: [],
      // 临时列表
      tempList: []
    };
  },
  computed: {
    // 破坏value变量引用，否则数据会保持不变
    copyValue() {
      return this.$uv.deepClone(this.modelValue);
    },
    columnNum() {
      return this.columnCount <= 0 ? 0 : this.columnCount >= 5 ? 5 : this.columnCount;
    },
    gapLeftStyle() {
      const style = {};
      style.width = this.$uv.addUnit(this.leftGap);
      return style;
    },
    gapRightStyle() {
      const style = {};
      style.width = this.$uv.addUnit(this.rightGap);
      return style;
    },
    gapCenterStyle() {
      const style = {};
      style.width = this.$uv.addUnit(this.columnGap);
      return style;
    },
    nvueWaterfallStyle() {
      const style = {};
      if (this.width != 0)
        style.width = this.$uv.addUnit(this.width);
      if (this.height != 0)
        style.height = this.$uv.addUnit(this.height);
      if (!style.width)
        style.width = this.$uv.addUnit(this.$uv.sys().windowWidth, "px");
      if (!style.height)
        style.height = this.$uv.addUnit(this.$uv.sys().windowHeight, "px");
      return this.$uv.deepMerge(style, this.$uv.addStyle(this.customStyle));
    }
  },
  watch: {
    copyValue(nVal, oVal) {
      if (nVal.length != 0) {
        let startIndex = Array.isArray(oVal) && oVal.length > 0 ? oVal.length : 0;
        this.tempList = this.tempList.concat(this.$uv.deepClone(nVal.slice(startIndex)));
        this.splitData();
      }
    }
  },
  mounted() {
    this.tempList = this.$uv.deepClone(this.copyValue);
    this.splitData();
  },
  methods: {
    // 滚动到底部触发事件
    scrolltolower(e) {
      this.$uv.sleep(30).then(() => {
        this.$emit("scrolltolower");
      });
    },
    // 拆分数据
    async splitData() {
      let rectArr = [];
      let emitList = {};
      if (!this.tempList.length)
        return;
      for (let i = 1; i <= this.columnNum; i++) {
        const rect = await this.$uvGetRect(`#uv-waterfall-${i}`);
        rectArr.push({ ...rect, name: i });
      }
      let item = this.tempList[0];
      if (!item)
        return;
      const minCol = this.getMin(rectArr);
      item.width = minCol.width;
      this[`list${minCol.name}`].push(item);
      emitList.name = `list${minCol.name}`;
      emitList.value = item;
      this.$emit("changeList", emitList);
      this.tempList.splice(0, 1);
      if (this.tempList.length) {
        let _timeout = this.addTime;
        await this.$uv.sleep(_timeout);
        this.splitData();
      } else {
        this.$emit("finish");
      }
    },
    getMin(arr) {
      let result = null;
      const filter = arr.filter((item) => item.height == 0);
      if (!filter.length) {
        const min = Math.min.apply(Math, arr.map((item2) => {
          return item2.height;
        }));
        const [item] = arr.filter((item2) => item2.height == min);
        result = item;
      } else {
        let newArr = [];
        arr.map((item, index) => {
          newArr.push({ len: this[`list${index + 1}`].length, item });
        });
        const minLen = Math.min.apply(Math, newArr.map((item) => {
          return item.len;
        }));
        try {
          const { item } = newArr.find((item2) => item2.len == minLen && item2.item.height == 0);
          result = item;
        } catch (e) {
          const { item } = newArr.find((item2) => item2.item.height == 0);
          result = item;
        }
      }
      return result;
    },
    // 清空数据列表
    async clear() {
      for (let i = 0; i < this.columnCount; i++) {
        this[`list${i + 1}`] = [];
      }
      this.$emit("update:modelValue", []);
      this.tempList = [];
      await this.$uv.sleep(300);
      this.$emit("clear");
    },
    // 清除指定的某一条数据，根据id来实现
    remove(id) {
      let index = -1;
      for (let i = 1; i <= this.columnCount; i++) {
        index = this[`list${i}`].findIndex((item) => item[this.idKey] == id);
        if (index != -1) {
          this[`list${i}`].splice(index, 1);
        }
      }
      index = this.modelValue.findIndex((item) => item[this.idKey] == id);
      if (index != -1)
        this.$emit("update:modelValue", this.modelValue.splice(index, 1));
      this.$emit("remove", id);
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.s($options.gapLeftStyle),
    b: $options.columnNum >= 1
  }, $options.columnNum >= 1 ? {} : {}, {
    c: $options.columnNum >= 2
  }, $options.columnNum >= 2 ? {
    d: common_vendor.s($options.gapCenterStyle)
  } : {}, {
    e: $options.columnNum >= 3
  }, $options.columnNum >= 3 ? {
    f: common_vendor.s($options.gapCenterStyle)
  } : {}, {
    g: $options.columnNum >= 4
  }, $options.columnNum >= 4 ? {
    h: common_vendor.s($options.gapCenterStyle)
  } : {}, {
    i: $options.columnNum >= 5
  }, $options.columnNum >= 5 ? {
    j: common_vendor.s($options.gapCenterStyle)
  } : {}, {
    k: common_vendor.s($options.gapRightStyle)
  });
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-6b600e4c"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../../../.sourcemap/mp-weixin/uni_modules/uv-waterfall/components/uv-waterfall/uv-waterfall.js.map

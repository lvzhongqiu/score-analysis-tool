(self.webpackChunk=self.webpackChunk||[]).push([[717],{59645:function(__unused_webpack_module,__webpack_exports__,__webpack_require__){"use strict";eval(`// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": function() { return /* binding */ layouts; }
});

// EXTERNAL MODULE: ./node_modules/@umijs/babel-preset-umi/node_modules/@babel/runtime/helpers/toConsumableArray.js
var toConsumableArray = __webpack_require__(19632);
var toConsumableArray_default = /*#__PURE__*/__webpack_require__.n(toConsumableArray);
// EXTERNAL MODULE: ./node_modules/@umijs/babel-preset-umi/node_modules/@babel/runtime/helpers/slicedToArray.js
var slicedToArray = __webpack_require__(5574);
var slicedToArray_default = /*#__PURE__*/__webpack_require__.n(slicedToArray);
// EXTERNAL MODULE: ./node_modules/react/index.js
var react = __webpack_require__(67294);
// EXTERNAL MODULE: ./src/.umi-production/exports.ts + 23 modules
var _umi_production_exports = __webpack_require__(91566);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/toConsumableArray.js + 2 modules
var esm_toConsumableArray = __webpack_require__(74902);
// EXTERNAL MODULE: ./node_modules/classnames/index.js
var classnames = __webpack_require__(93967);
var classnames_default = /*#__PURE__*/__webpack_require__.n(classnames);
// EXTERNAL MODULE: ./node_modules/rc-util/es/omit.js
var omit = __webpack_require__(98423);
// EXTERNAL MODULE: ./node_modules/antd/es/config-provider/context.js
var context = __webpack_require__(53124);
// EXTERNAL MODULE: ./node_modules/antd/es/layout/context.js
var layout_context = __webpack_require__(82401);
// EXTERNAL MODULE: ./node_modules/rc-util/es/Children/toArray.js
var toArray = __webpack_require__(50344);
// EXTERNAL MODULE: ./node_modules/antd/es/layout/Sider.js + 3 modules
var Sider = __webpack_require__(23342);
;// CONCATENATED MODULE: ./node_modules/antd/es/layout/hooks/useHasSider.js


function useHasSider(siders, children, hasSider) {
  if (typeof hasSider === 'boolean') {
    return hasSider;
  }
  if (siders.length) {
    return true;
  }
  const childNodes = (0,toArray/* default */.Z)(children);
  return childNodes.some(node => node.type === Sider/* default */.Z);
}
// EXTERNAL MODULE: ./node_modules/antd/es/layout/style/index.js
var layout_style = __webpack_require__(24793);
;// CONCATENATED MODULE: ./node_modules/antd/es/layout/layout.js
"use client";


var __rest = undefined && undefined.__rest || function (s, e) {
  var t = {};
  for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0) t[p] = s[p];
  if (s != null && typeof Object.getOwnPropertySymbols === "function") for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
    if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i])) t[p[i]] = s[p[i]];
  }
  return t;
};








function generator(_ref) {
  let {
    suffixCls,
    tagName,
    displayName
  } = _ref;
  return BasicComponent => {
    const Adapter = /*#__PURE__*/react.forwardRef((props, ref) => (/*#__PURE__*/react.createElement(BasicComponent, Object.assign({
      ref: ref,
      suffixCls: suffixCls,
      tagName: tagName
    }, props))));
    if (false) {}
    return Adapter;
  };
}
const Basic = /*#__PURE__*/react.forwardRef((props, ref) => {
  const {
      prefixCls: customizePrefixCls,
      suffixCls,
      className,
      tagName: TagName
    } = props,
    others = __rest(props, ["prefixCls", "suffixCls", "className", "tagName"]);
  const {
    getPrefixCls
  } = react.useContext(context/* ConfigContext */.E_);
  const prefixCls = getPrefixCls('layout', customizePrefixCls);
  const [wrapSSR, hashId, cssVarCls] = (0,layout_style/* default */.ZP)(prefixCls);
  const prefixWithSuffixCls = suffixCls ? \`\${prefixCls}-\${suffixCls}\` : prefixCls;
  return wrapSSR(/*#__PURE__*/react.createElement(TagName, Object.assign({
    className: classnames_default()(customizePrefixCls || prefixWithSuffixCls, className, hashId, cssVarCls),
    ref: ref
  }, others)));
});
const BasicLayout = /*#__PURE__*/react.forwardRef((props, ref) => {
  const {
    direction
  } = react.useContext(context/* ConfigContext */.E_);
  const [siders, setSiders] = react.useState([]);
  const {
      prefixCls: customizePrefixCls,
      className,
      rootClassName,
      children,
      hasSider,
      tagName: Tag,
      style
    } = props,
    others = __rest(props, ["prefixCls", "className", "rootClassName", "children", "hasSider", "tagName", "style"]);
  const passedProps = (0,omit/* default */.Z)(others, ['suffixCls']);
  const {
    getPrefixCls,
    className: contextClassName,
    style: contextStyle
  } = (0,context/* useComponentConfig */.dj)('layout');
  const prefixCls = getPrefixCls('layout', customizePrefixCls);
  const mergedHasSider = useHasSider(siders, children, hasSider);
  const [wrapCSSVar, hashId, cssVarCls] = (0,layout_style/* default */.ZP)(prefixCls);
  const classString = classnames_default()(prefixCls, {
    [\`\${prefixCls}-has-sider\`]: mergedHasSider,
    [\`\${prefixCls}-rtl\`]: direction === 'rtl'
  }, contextClassName, className, rootClassName, hashId, cssVarCls);
  const contextValue = react.useMemo(() => ({
    siderHook: {
      addSider: id => {
        setSiders(prev => [].concat((0,esm_toConsumableArray/* default */.Z)(prev), [id]));
      },
      removeSider: id => {
        setSiders(prev => prev.filter(currentId => currentId !== id));
      }
    }
  }), []);
  return wrapCSSVar(/*#__PURE__*/react.createElement(layout_context/* LayoutContext */.V.Provider, {
    value: contextValue
  }, /*#__PURE__*/react.createElement(Tag, Object.assign({
    ref: ref,
    className: classString,
    style: Object.assign(Object.assign({}, contextStyle), style)
  }, passedProps), children)));
});
const Layout = generator({
  tagName: 'div',
  displayName: 'Layout'
})(BasicLayout);
const Header = generator({
  suffixCls: 'header',
  tagName: 'header',
  displayName: 'Header'
})(Basic);
const Footer = generator({
  suffixCls: 'footer',
  tagName: 'footer',
  displayName: 'Footer'
})(Basic);
const Content = generator({
  suffixCls: 'content',
  tagName: 'main',
  displayName: 'Content'
})(Basic);

/* harmony default export */ var layout = (Layout);
;// CONCATENATED MODULE: ./node_modules/antd/es/layout/index.js
"use client";



const layout_Layout = layout;
layout_Layout.Header = Header;
layout_Layout.Footer = Footer;
layout_Layout.Content = Content;
layout_Layout.Sider = Sider/* default */.Z;
layout_Layout._InternalSiderContext = Sider/* SiderContext */.D;
/* harmony default export */ var es_layout = (layout_Layout);
// EXTERNAL MODULE: ./node_modules/antd/es/config-provider/index.js + 8 modules
var config_provider = __webpack_require__(21532);
// EXTERNAL MODULE: ./node_modules/antd/es/menu/index.js + 10 modules
var menu = __webpack_require__(50136);
// EXTERNAL MODULE: ./node_modules/antd/lib/locale/zh_CN.js
var zh_CN = __webpack_require__(82925);
// EXTERNAL MODULE: ./node_modules/@babel/runtime/helpers/esm/extends.js
var esm_extends = __webpack_require__(87462);
;// CONCATENATED MODULE: ./node_modules/@ant-design/icons-svg/es/asn/MenuFoldOutlined.js
// This icon file is generated automatically.
var MenuFoldOutlined = { "icon": { "tag": "svg", "attrs": { "viewBox": "64 64 896 896", "focusable": "false" }, "children": [{ "tag": "path", "attrs": { "d": "M408 442h480c4.4 0 8-3.6 8-8v-56c0-4.4-3.6-8-8-8H408c-4.4 0-8 3.6-8 8v56c0 4.4 3.6 8 8 8zm-8 204c0 4.4 3.6 8 8 8h480c4.4 0 8-3.6 8-8v-56c0-4.4-3.6-8-8-8H408c-4.4 0-8 3.6-8 8v56zm504-486H120c-4.4 0-8 3.6-8 8v56c0 4.4 3.6 8 8 8h784c4.4 0 8-3.6 8-8v-56c0-4.4-3.6-8-8-8zm0 632H120c-4.4 0-8 3.6-8 8v56c0 4.4 3.6 8 8 8h784c4.4 0 8-3.6 8-8v-56c0-4.4-3.6-8-8-8zM115.4 518.9L271.7 642c5.8 4.6 14.4.5 14.4-6.9V388.9c0-7.4-8.5-11.5-14.4-6.9L115.4 505.1a8.74 8.74 0 000 13.8z" } }] }, "name": "menu-fold", "theme": "outlined" };
/* harmony default export */ var asn_MenuFoldOutlined = (MenuFoldOutlined);

// EXTERNAL MODULE: ./node_modules/@ant-design/icons/es/components/AntdIcon.js + 3 modules
var AntdIcon = __webpack_require__(42135);
;// CONCATENATED MODULE: ./node_modules/@ant-design/icons/es/icons/MenuFoldOutlined.js

// GENERATE BY ./scripts/generate.ts
// DON NOT EDIT IT MANUALLY




var MenuFoldOutlined_MenuFoldOutlined = function MenuFoldOutlined(props, ref) {
  return /*#__PURE__*/react.createElement(AntdIcon/* default */.Z, (0,esm_extends/* default */.Z)({}, props, {
    ref: ref,
    icon: asn_MenuFoldOutlined
  }));
};

/**![menu-fold](data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIGZpbGw9IiNjYWNhY2EiIHZpZXdCb3g9IjY0IDY0IDg5NiA4OTYiIGZvY3VzYWJsZT0iZmFsc2UiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTQwOCA0NDJoNDgwYzQuNCAwIDgtMy42IDgtOHYtNTZjMC00LjQtMy42LTgtOC04SDQwOGMtNC40IDAtOCAzLjYtOCA4djU2YzAgNC40IDMuNiA4IDggOHptLTggMjA0YzAgNC40IDMuNiA4IDggOGg0ODBjNC40IDAgOC0zLjYgOC04di01NmMwLTQuNC0zLjYtOC04LThINDA4Yy00LjQgMC04IDMuNi04IDh2NTZ6bTUwNC00ODZIMTIwYy00LjQgMC04IDMuNi04IDh2NTZjMCA0LjQgMy42IDggOCA4aDc4NGM0LjQgMCA4LTMuNiA4LTh2LTU2YzAtNC40LTMuNi04LTgtOHptMCA2MzJIMTIwYy00LjQgMC04IDMuNi04IDh2NTZjMCA0LjQgMy42IDggOCA4aDc4NGM0LjQgMCA4LTMuNiA4LTh2LTU2YzAtNC40LTMuNi04LTgtOHpNMTE1LjQgNTE4LjlMMjcxLjcgNjQyYzUuOCA0LjYgMTQuNC41IDE0LjQtNi45VjM4OC45YzAtNy40LTguNS0xMS41LTE0LjQtNi45TDExNS40IDUwNS4xYTguNzQgOC43NCAwIDAwMCAxMy44eiIgLz48L3N2Zz4=) */
var RefIcon = /*#__PURE__*/react.forwardRef(MenuFoldOutlined_MenuFoldOutlined);
if (false) {}
/* harmony default export */ var icons_MenuFoldOutlined = (RefIcon);
;// CONCATENATED MODULE: ./node_modules/@ant-design/icons-svg/es/asn/MenuUnfoldOutlined.js
// This icon file is generated automatically.
var MenuUnfoldOutlined = { "icon": { "tag": "svg", "attrs": { "viewBox": "64 64 896 896", "focusable": "false" }, "children": [{ "tag": "path", "attrs": { "d": "M408 442h480c4.4 0 8-3.6 8-8v-56c0-4.4-3.6-8-8-8H408c-4.4 0-8 3.6-8 8v56c0 4.4 3.6 8 8 8zm-8 204c0 4.4 3.6 8 8 8h480c4.4 0 8-3.6 8-8v-56c0-4.4-3.6-8-8-8H408c-4.4 0-8 3.6-8 8v56zm504-486H120c-4.4 0-8 3.6-8 8v56c0 4.4 3.6 8 8 8h784c4.4 0 8-3.6 8-8v-56c0-4.4-3.6-8-8-8zm0 632H120c-4.4 0-8 3.6-8 8v56c0 4.4 3.6 8 8 8h784c4.4 0 8-3.6 8-8v-56c0-4.4-3.6-8-8-8zM142.4 642.1L298.7 519a8.84 8.84 0 000-13.9L142.4 381.9c-5.8-4.6-14.4-.5-14.4 6.9v246.3a8.9 8.9 0 0014.4 7z" } }] }, "name": "menu-unfold", "theme": "outlined" };
/* harmony default export */ var asn_MenuUnfoldOutlined = (MenuUnfoldOutlined);

;// CONCATENATED MODULE: ./node_modules/@ant-design/icons/es/icons/MenuUnfoldOutlined.js

// GENERATE BY ./scripts/generate.ts
// DON NOT EDIT IT MANUALLY




var MenuUnfoldOutlined_MenuUnfoldOutlined = function MenuUnfoldOutlined(props, ref) {
  return /*#__PURE__*/react.createElement(AntdIcon/* default */.Z, (0,esm_extends/* default */.Z)({}, props, {
    ref: ref,
    icon: asn_MenuUnfoldOutlined
  }));
};

/**![menu-unfold](data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIGZpbGw9IiNjYWNhY2EiIHZpZXdCb3g9IjY0IDY0IDg5NiA4OTYiIGZvY3VzYWJsZT0iZmFsc2UiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTQwOCA0NDJoNDgwYzQuNCAwIDgtMy42IDgtOHYtNTZjMC00LjQtMy42LTgtOC04SDQwOGMtNC40IDAtOCAzLjYtOCA4djU2YzAgNC40IDMuNiA4IDggOHptLTggMjA0YzAgNC40IDMuNiA4IDggOGg0ODBjNC40IDAgOC0zLjYgOC04di01NmMwLTQuNC0zLjYtOC04LThINDA4Yy00LjQgMC04IDMuNi04IDh2NTZ6bTUwNC00ODZIMTIwYy00LjQgMC04IDMuNi04IDh2NTZjMCA0LjQgMy42IDggOCA4aDc4NGM0LjQgMCA4LTMuNiA4LTh2LTU2YzAtNC40LTMuNi04LTgtOHptMCA2MzJIMTIwYy00LjQgMC04IDMuNi04IDh2NTZjMCA0LjQgMy42IDggOCA4aDc4NGM0LjQgMCA4LTMuNiA4LTh2LTU2YzAtNC40LTMuNi04LTgtOHpNMTQyLjQgNjQyLjFMMjk4LjcgNTE5YTguODQgOC44NCAwIDAwMC0xMy45TDE0Mi40IDM4MS45Yy01LjgtNC42LTE0LjQtLjUtMTQuNCA2Ljl2MjQ2LjNhOC45IDguOSAwIDAwMTQuNCA3eiIgLz48L3N2Zz4=) */
var MenuUnfoldOutlined_RefIcon = /*#__PURE__*/react.forwardRef(MenuUnfoldOutlined_MenuUnfoldOutlined);
if (false) {}
/* harmony default export */ var icons_MenuUnfoldOutlined = (MenuUnfoldOutlined_RefIcon);
// EXTERNAL MODULE: ./node_modules/dayjs/locale/zh-cn.js
var zh_cn = __webpack_require__(33852);
;// CONCATENATED MODULE: ./node_modules/swiper/swiper.css
// extracted by mini-css-extract-plugin

;// CONCATENATED MODULE: ./node_modules/swiper/modules/autoplay.css
// extracted by mini-css-extract-plugin

// EXTERNAL MODULE: ./src/assets/images/empty.png
var empty = __webpack_require__(722);
// EXTERNAL MODULE: ./node_modules/@umijs/babel-preset-umi/node_modules/@babel/runtime/helpers/objectSpread2.js
var objectSpread2 = __webpack_require__(97857);
var objectSpread2_default = /*#__PURE__*/__webpack_require__.n(objectSpread2);
// EXTERNAL MODULE: ./node_modules/react-dom/index.js
var react_dom = __webpack_require__(73935);
// EXTERNAL MODULE: ./node_modules/react-list/react-list.js
var react_list = __webpack_require__(76970);
var react_list_default = /*#__PURE__*/__webpack_require__.n(react_list);
// EXTERNAL MODULE: ./node_modules/antd/es/modal/index.js + 28 modules
var modal = __webpack_require__(44651);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons/es/icons/ExclamationCircleFilled.js + 1 modules
var ExclamationCircleFilled = __webpack_require__(21640);
// EXTERNAL MODULE: ./src/components/index.js
var components = __webpack_require__(969);
;// CONCATENATED MODULE: ./node_modules/enum-plus/es/utils.js
/**
 * - **EN:** Alias of \`items\`. If the enum contains a field with the same name as \`items\`, you can
 *   access it by this Symbol as the field name
 * - **CN:** \u679A\u4E3E\`items\`\u96C6\u5408\u7684\u522B\u540D\u3002\u5982\u679C\u679A\u4E3E\u4E2D\u5305\u542B\u4E86\`items\`\u7684\u540C\u540D\u5B57\u6BB5\uFF0C\u53EF\u4EE5\u901A\u8FC7\u6B64Symbol\u4F5C\u4E3A\u5B57\u6BB5\u540D\u6765\u8BBF\u95EE
 */
const ITEMS = Symbol.for('[items]');

/**
 * - **EN:** Alias of \`keys\`. If the enum contains a field with the same name as \`keys\`, you can
 *   access it by this Symbol as the field name
 * - **CN:** \u679A\u4E3Ekeys\u96C6\u5408\u7684\u522B\u540D\u3002\u5982\u679C\u679A\u4E3E\u4E2D\u5305\u542B\u4E86\`keys\`\u7684\u540C\u540D\u5B57\u6BB5\uFF0C\u53EF\u4EE5\u901A\u8FC7\u6B64Symbol\u4F5C\u4E3A\u5B57\u6BB5\u540D\u6765\u8BBF\u95EE
 */
const KEYS = Symbol.for('[keys]');

/**
 * - **EN:** Alias of \`values\`. If the enum contains a field with the same name as \`values\`, you can
 *   access it by this Symbol as the field name
 * - **CN:** \u679A\u4E3Evalues\u96C6\u5408\u7684\u522B\u540D\u3002\u5982\u679C\u679A\u4E3E\u4E2D\u5305\u542B\u4E86\`values\`\u7684\u540C\u540D\u5B57\u6BB5\uFF0C\u53EF\u4EE5\u901A\u8FC7\u6B64Symbol\u4F5C\u4E3A\u5B57\u6BB5\u540D\u6765\u8BBF\u95EE
 */
const VALUES = Symbol.for('[values]');

/**
 * - **EN:** Alias of \`labels\`. If the enum contains a field with the same name as \`labels\`, you can
 *   access it by this Symbol as the field name
 * - **CN:** \u679A\u4E3Elabels\u96C6\u5408\u7684\u522B\u540D\u3002\u5982\u679C\u679A\u4E3E\u4E2D\u5305\u542B\u4E86\`labels\`\u7684\u540C\u540D\u5B57\u6BB5\uFF0C\u53EF\u4EE5\u901A\u8FC7\u6B64Symbol\u4F5C\u4E3A\u5B57\u6BB5\u540D\u6765\u8BBF\u95EE
 */
const LABELS = Symbol.for('[labels]');

/**
 * - **EN:** Alias of \`raw\`. If the enum contains a field with the same name as \`raw\`, you can access
 *   it by this Symbol as the field name
 * - **CN:** \u679A\u4E3Eraw\u96C6\u5408\u7684\u522B\u540D\u3002\u5982\u679C\u679A\u4E3E\u4E2D\u5305\u542B\u4E86\`raw\`\u7684\u540C\u540D\u5B57\u6BB5\uFF0C\u53EF\u4EE5\u901A\u8FC7\u6B64Symbol\u4F5C\u4E3A\u5B57\u6BB5\u540D\u6765\u8BBF\u95EE
 */
const RAW = Symbol.for('[raw]');
const ENUM_OPTIONS = Symbol.for('[EnumOptions]');

/**
 * - **EN:** Alias of \`meta\`. If the enum contains a field with the same name as \`meta\`, you can
 *   access it by this Symbol as the field name
 * - **CN:** \u679A\u4E3E\`meta\`\u96C6\u5408\u7684\u522B\u540D\u3002\u5982\u679C\u679A\u4E3E\u4E2D\u5305\u542B\u4E86\`meta\`\u7684\u540C\u540D\u5B57\u6BB5\uFF0C\u53EF\u4EE5\u901A\u8FC7\u6B64Symbol\u4F5C\u4E3A\u5B57\u6BB5\u540D\u6765\u8BBF\u95EE
 */
const META = Symbol.for('[meta]');

/**
 * - **EN:** Alias of \`named\`. If the enum contains a field with the same name as \`named\`, you can
 *   access it by this Symbol as the field name
 * - **CN:** \u679A\u4E3E\`named\`\u96C6\u5408\u7684\u522B\u540D\u3002\u5982\u679C\u679A\u4E3E\u4E2D\u5305\u542B\u4E86\`named\`\u7684\u540C\u540D\u5B57\u6BB5\uFF0C\u53EF\u4EE5\u901A\u8FC7\u6B64Symbol\u4F5C\u4E3A\u5B57\u6BB5\u540D\u6765\u8BBF\u95EE
 */
const NAMED = Symbol.for('[named]');

/**
 * - **CN:** \u5224\u65AD\u5BF9\u8C61\u662F\u5426 \`EnumItem\` \u5B9E\u4F8B
 * - **EN:** Check whether the object is an \`EnumItem\` instance
 */
const IS_ENUM_ITEM = Symbol.for('[IsEnumItem]');

/**
 * - **EN:** Check whether the object is an enum type
 * - **CN:** \u5224\u65AD\u5BF9\u8C61\u662F\u5426\u679A\u4E3E\u7C7B\u578B
 */
const IS_ENUM = Symbol.for('[IsEnum]');

/**
 * - **EN:** Check whether the object is an \`EnumItems\` collection array
 * - **CN:** \u5224\u65AD\u5BF9\u8C61\u662F\u5426 \`EnumItems\` \u96C6\u5408\u6570\u7EC4
 */
const IS_ENUM_ITEMS = Symbol.for('[IsEnumItems]');

/**
 * - **EN:** Default global localization function, only used to resolve built-in resources into
 *   English, does not provide actual localization functions
 * - **CN:** \u9ED8\u8BA4\u7684\u5168\u5C40\u672C\u5730\u5316\u51FD\u6570\uFF0C\u4EC5\u7528\u4E8E\u5C06\u5185\u7F6E\u8D44\u6E90\u89E3\u6790\u4E3A\u82F1\u6587\uFF0C\u5E76\u4E0D\u63D0\u4F9B\u5B9E\u9645\u7684\u672C\u5730\u5316\u529F\u80FD
 */
const defaultLocalize = content => {
  return content;
};
//# sourceMappingURL=utils.js.map
;// CONCATENATED MODULE: ./node_modules/enum-plus/es/global-config.js

const localizer = {
  localize: defaultLocalize
};
/** Internal module, do not use. */
const internalConfig = {
  autoLabel: true
};
//# sourceMappingURL=global-config.js.map
;// CONCATENATED MODULE: ./node_modules/enum-plus/es/enum-item.js



/**
 * - **EN:** Represents a single item in an enumeration collection.
 * - **CN:** \u8868\u793A\u679A\u4E3E\u96C6\u5408\u4E2D\u7684\u5355\u4E2A\u679A\u4E3E\u9879
 *
 * @template T Represents the type of the enum item's initialization object | \u8868\u793A\u679A\u4E3E\u9879\u521D\u59CB\u5316\u5BF9\u8C61\u7684\u7C7B\u578B
 * @template V Represents the type of the enum item's value (usually string or number) |
 *   \u8868\u793A\u679A\u4E3E\u9879\u503C\u7684\u7C7B\u578B\uFF08\u901A\u5E38\u662F\u5B57\u7B26\u4E32\u6216\u6570\u5B57\uFF09
 * @template K Represents the type of the enum item's key | \u8868\u793A\u679A\u4E3E\u9879\u952E\u7684\u7C7B\u578B
 */
class EnumItemClass {
  _options;
  _label;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  _localize;

  /**
   * - **EN:** Creates an instance of EnumItemClass.
   * - **CN:** \u521B\u5EFA EnumItemClass \u7684\u5B9E\u4F8B
   *
   * @param key The key of the enum item | \u679A\u4E3E\u9879\u952E
   * @param value The value of the enum item | \u679A\u4E3E\u9879\u503C
   * @param label The display name of the enum item | \u679A\u4E3E\u9879\u663E\u793A\u540D\u79F0
   * @param raw The original initialization object | \u539F\u59CB\u521D\u59CB\u5316\u5BF9\u8C61
   * @param options Optional settings for the enum item | \u679A\u4E3E\u9879\u7684\u53EF\u9009\u8BBE\u7F6E
   */
  constructor(key, value, label, raw, options) {
    this.key = key;
    this.value = value;
    this.label = label;
    this.raw = raw;

    // Should use _label instead of label closure, to make sure it can be serialized correctly
    Object.defineProperty(this, '_label', {
      value: label,
      writable: false,
      enumerable: false,
      configurable: false
    });
    // Use defineProperties instead of direct field, to:
    // 1. Make fields readonly
    // 2. Preserve getters after serialized/deserialized
    Object.defineProperties(this, {
      value: {
        value,
        writable: false,
        enumerable: true,
        configurable: false
      },
      label: {
        get: function () {
          const labelPrefix = this._options?.labelPrefix;
          const autoLabel = this._options?.autoLabel ?? internalConfig.autoLabel;
          let localeKey = this._label;
          if (typeof localeKey === 'function') {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            return localeKey(this);
          }
          if (autoLabel && labelPrefix != null) {
            if (typeof autoLabel === 'function') {
              localeKey = autoLabel({
                item: this,
                labelPrefix: labelPrefix
              });
            } else {
              localeKey = \`\${labelPrefix}\${this._label}\`;
            }
          }
          return this._localize(localeKey) ?? localeKey;
        },
        enumerable: true,
        configurable: false
      },
      key: {
        value: key,
        writable: false,
        enumerable: true,
        configurable: false
      },
      raw: {
        value: raw,
        writable: false,
        enumerable: true,
        configurable: false
      }
    });
    // Do not use class field here, because don't want print this field in Node.js
    Object.defineProperty(this, '_options', {
      value: options,
      writable: false,
      enumerable: false,
      configurable: false
    });
    this._localize = undefined;
    Object.defineProperty(this, '_localize', {
      value: function (content) {
        const localize = this._options?.localize ?? localizer.localize;
        if (typeof localize === 'function') {
          return localize(content);
        }
        return content;
      },
      writable: false,
      enumerable: false,
      configurable: false
    });
    Object.freeze(this);
  }

  /**
   * - **EN:** The value of the enum item
   * - **CN:** \u679A\u4E3E\u9879\u7684\u503C
   */
  value;

  /**
   * - **EN:** The label of the enum item (also known as display name)
   * - **CN:** \u679A\u4E3E\u9879\u7684\u6807\u7B7E\uFF08\u4EA6\u79F0\u663E\u793A\u540D\u79F0\uFF09
   */
  label;

  /**
   * - **EN:** The key of the enum item, which is the key in the initialization object when creating
   *   the enum collection.
   * - **CN:** \u679A\u4E3E\u9879\u7684\u952E\uFF0C\u5373\u521B\u5EFA\u679A\u4E3E\u96C6\u5408\u65F6\u521D\u59CB\u5316\u5BF9\u8C61\u4E2D\u7684\u952E
   */
  key;

  /**
   * - **EN:** The original initialization object of the enum item, which is the sub-object of a
   *   single enum item when creating the enum collection.
   * - **CN:** \u679A\u4E3E\u9879\u7684\u539F\u59CB\u521D\u59CB\u5316\u5BF9\u8C61\uFF0C\u5373\u521B\u5EFA\u679A\u4E3E\u96C6\u5408\u65F6\u5355\u4E2A\u679A\u4E3E\u9879\u7684\u5B50\u5BF9\u8C61
   */
  raw;
  /**
   * - **EN:** A boolean value indicates that this is an enum item instance.
   * - **CN:** \u5E03\u5C14\u503C\uFF0C\u8868\u793A\u8FD9\u662F\u4E00\u4E2A\u679A\u4E3E\u9879\u5B9E\u4F8B
   */
  // Do not use readonly field here, because don't want print this field in Node.js
  // eslint-disable-next-line @typescript-eslint/class-literal-property-style
  get [IS_ENUM_ITEM]() {
    return true;
  }
  /**
   * - **EN:** Auto convert to a correct primitive type. This method is called when the object is used
   *   in a context that requires a primitive value.
   *
   * > The priority of this method is higher than both \`valueOf\` and \`toString\` methods.
   *
   * - **CN:** \u81EA\u52A8\u8F6C\u6362\u4E3A\u6B63\u786E\u7684\u539F\u59CB\u7C7B\u578B\u3002\u5F53\u5BF9\u8C61\u88AB\u7528\u5728\u9700\u8981\u539F\u59CB\u503C\u7684\u4E0A\u4E0B\u6587\u4E2D\u65F6\u4F1A\u8C03\u7528\u6B64\u65B9\u6CD5\u3002
   *
   * > \u6B64\u65B9\u6CD5\u7684\u4F18\u5148\u7EA7\u9AD8\u4E8E \`valueOf\` \u548C \`toString\` \u65B9\u6CD5\u3002
   *
   * @param hint {'number' | 'string' | 'default'} - A string indicating the preferred type of the
   *   result | \u6307\u793A\u7ED3\u679C\u7684\u9996\u9009\u7C7B\u578B
   *
   * @returns The primitive value of the enum item, either its value or label based on the hint |
   *   \u679A\u4E3E\u9879\u7684\u539F\u59CB\u503C\uFF0C\u6839\u636E\u63D0\u793A\u8FD4\u56DE\u5176\u503C\u6216\u6807\u7B7E
   */
  // @ts-expect-error: because don't want show \`Symbol\` in vscode's intellisense, it should work in background
  [Symbol.toPrimitive](hint) {
    if (hint === 'number') {
      // for the cases like Number(value) or +value
      return this.valueOf();
    } else if (hint === 'string') {
      // for the cases like String(value), \`\${value}\`
      return this.toString();
    }
    // for the cases like '' + value, value == 1
    return this.valueOf();
  }

  /**
   * - **EN:** Returns the string representation of the enum item, which is its label. This method is
   *   called when the object is used in a context that requires a string value, such as string
   *   concatenation or template literals.
   *
   * > The priority of this method is lower than the \`valueOf\` method
   *
   * - **CN:** \u8FD4\u56DE\u679A\u4E3E\u9879\u7684\u5B57\u7B26\u4E32\u8868\u793A\u5F62\u5F0F\uFF0C\u5373\u5176\u663E\u793A\u540D\u79F0\u3002\u5F53\u5BF9\u8C61\u88AB\u7528\u5728\u9700\u8981\u5B57\u7B26\u4E32\u503C\u7684\u4E0A\u4E0B\u6587\u4E2D\u65F6\u4F1A\u8C03\u7528\u6B64\u65B9\u6CD5\uFF0C\u4F8B\u5982\u5B57\u7B26\u4E32\u8FDE\u63A5\u6216\u6A21\u677F\u5B57\u9762\u91CF\u3002
   *
   * > \u6B64\u65B9\u6CD5\u7684\u4F18\u5148\u7EA7\u4F4E\u4E8E \`valueOf\` \u65B9\u6CD5
   *
   * @returns The display name of the enum item | \u679A\u4E3E\u9879\u7684\u663E\u793A\u540D\u79F0
   */
  toString() {
    return this.label;
  }
  /**
   * - **EN:** Returns the localized string representation of the enum item, which is its label. This
   *   method is called when the object is used in a context that requires a localized string value,
   *   such as \`toLocaleString\` method.
   * - **CN:** \u8FD4\u56DE\u679A\u4E3E\u9879\u7684\u672C\u5730\u5316\u5B57\u7B26\u4E32\u8868\u793A\u5F62\u5F0F\uFF0C\u5373\u5176\u663E\u793A\u540D\u79F0\u3002\u5F53\u5BF9\u8C61\u88AB\u7528\u5728\u9700\u8981\u672C\u5730\u5316\u5B57\u7B26\u4E32\u503C\u7684\u4E0A\u4E0B\u6587\u4E2D\u65F6\u4F1A\u8C03\u7528\u6B64\u65B9\u6CD5\uFF0C\u4F8B\u5982 \`toLocaleString\` \u65B9\u6CD5\u3002
   *
   * @returns The localized display name of the enum item | \u679A\u4E3E\u9879\u7684\u672C\u5730\u5316\u663E\u793A\u540D\u79F0
   */
  toLocaleString() {
    return this.toString();
  }
  /**
   * - **EN:** Returns the primitive value of the enum item, which is its value. This method is called
   *   when the object is used in a context that requires a primitive value, such as mathematical
   *   operations.
   *
   * > The priority of this method is higher than the \`toString\` method
   *
   * - **CN:** \u8FD4\u56DE\u679A\u4E3E\u9879\u7684\u539F\u59CB\u503C\uFF0C\u5373\u5176\u503C\u3002\u5F53\u5BF9\u8C61\u88AB\u7528\u5728\u9700\u8981\u539F\u59CB\u503C\u7684\u4E0A\u4E0B\u6587\u4E2D\u65F6\u4F1A\u8C03\u7528\u6B64\u65B9\u6CD5\uFF0C\u4F8B\u5982\u6570\u5B66\u8FD0\u7B97\u3002
   *
   * > \u6B64\u65B9\u6CD5\u7684\u4F18\u5148\u7EA7\u9AD8\u4E8E \`toString\` \u65B9\u6CD5
   *
   * @returns The value of the enum item | \u679A\u4E3E\u9879\u7684\u503C
   */
  valueOf() {
    return this.value;
  }
}
//# sourceMappingURL=enum-item.js.map
;// CONCATENATED MODULE: ./node_modules/enum-plus/es/enum-items.js



/**
 * Enum items array, mostly are simple wrappers for EnumCollectionClass
 *
 * @template T Type of the initialization data of the enum collection
 *
 * @class EnumItemsArray
 *
 * @extends {EnumItemClass<T, K, V>[]}
 *
 * @implements {IEnumItems<T, K, V>}
 */
class EnumItemsArray extends Array {
  __raw__;
  /**
   * - **EN:** A boolean value indicates that this is an enum items array.
   * - **CN:** \u5E03\u5C14\u503C\uFF0C\u8868\u793A\u8FD9\u662F\u4E00\u4E2A\u679A\u4E3E\u9879\u6570\u7EC4
   */
  // Do not use readonly field here, because don't want print this field in Node.js
  // eslint-disable-next-line @typescript-eslint/class-literal-property-style
  get [IS_ENUM_ITEMS]() {
    return true;
  }
  [KEYS];
  [VALUES];
  labels;
  named;
  meta;
  _runtimeError;

  /**
   * Instantiate an enum items array
   *
   * @memberof EnumItemsArray
   *
   * @param {T} raw Original initialization data object
   * @param {EnumItemOptions<T[K], K, V, P> | undefined} options Enum item options
   */
  constructor(raw, options) {
    super();
    // Do not use class field here, because don't want print this field in Node.js
    Object.defineProperty(this, '__raw__', {
      value: raw,
      enumerable: false,
      writable: false,
      configurable: false
    });

    // Generate keys array
    // exclude number keys with a "reverse mapping" value, it means those "reverse mapping" keys of number enums
    const keys = parseKeys(raw);
    const parsed = keys.map(key => parseEnumItem(raw[key], key));
    this[KEYS] = keys;
    Object.freeze(keys);
    const items = [];
    const meta = {};
    this.meta = meta;
    const named = {};
    this.named = named;
    keys.forEach((key, index) => {
      const {
        value,
        label
      } = parsed[index];
      const item = new EnumItemClass(key, value, label, raw[key], options);
      items.push(item);
      this.push(item);
      named[key] = item;

      // Collect custom meta fields
      const itemRaw = raw[key];
      if (itemRaw && typeof itemRaw === 'object') {
        Object.keys(itemRaw).forEach(k => {
          const metaKey = k;
          if (metaKey !== 'key' && metaKey !== 'value' && metaKey !== 'label') {
            if (meta[metaKey] == null) {
              meta[metaKey] = [];
            }
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const metaValue = itemRaw[metaKey];
            if (metaValue != null) {
              meta[metaKey].push(metaValue);
            }
          }
        });
      }
    });
    // Freeze meta arrays
    Object.keys(meta).forEach(k => {
      Object.freeze(meta[k]);
    });

    // Generate values array
    const values = parsed.map(item => item.value);
    this[VALUES] = values;
    Object.freeze(values);

    // Generate labels array
    Object.defineProperty(this, 'labels', {
      get: function () {
        // Cannot save to static array because labels may be localized contents
        // Should not use \`items\` in the closure because the getter function cannot be fully serialized
        return Array.from(this).map(item => item.label);
      },
      enumerable: true,
      configurable: false
    });
    this._runtimeError = undefined;
    Object.defineProperty(this, '_runtimeError', {
      value: function (name) {
        return \`The \${name} property of the enumeration is only allowed to be used to declare the ts type, and cannot be accessed at runtime! Please use the typeof operator in the ts type, for example: typeof Week.\${name}\`;
      },
      writable: false,
      enumerable: false,
      configurable: false
    });
  }
  [Symbol.hasInstance](instance) {
    // intentionally use == to support both number and string format value
    return this.some(
    // eslint-disable-next-line eqeqeq
    i => instance == i.value || instance === i.key);
  }
  label(keyOrValue) {
    // Find by value, then try key
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (this.find(i => i.value === keyOrValue) ?? this.find(i => i.key === keyOrValue))?.label;
  }
  key(value) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return this.find(i => i.value === value)?.key;
  }
  raw(keyOrValue) {
    if (keyOrValue == null) {
      // Return the original initialization object
      return this.__raw__;
    } else {
      // Find by key
      if (Object.keys(this.__raw__).some(k => k === keyOrValue)) {
        return this.__raw__[keyOrValue];
      }
      // Find by value
      const itemByValue = this.find(i => i.value === keyOrValue);
      if (itemByValue) {
        return itemByValue.raw;
      }
      return undefined;
    }
  }
  has(keyOrValue) {
    return this.some(i => i.value === keyOrValue || i.key === keyOrValue);
  }
  findBy(field, value) {
    return this.find(item => {
      if (field === 'key' || field === 'value') {
        return item[field] === value;
      } else if (field === 'label') {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        return item.raw?.label === value || item.label === value;
      } else {
        // For other fields, use the raw object to find
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        return item.raw?.[field] === value;
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    });
  }
  toList(config) {
    const {
      valueField = 'value',
      labelField = 'label',
      extra
    } = config ?? {};
    return Array.from(this).map(item => {
      const valueFieldName = typeof valueField === 'function' ? valueField(item) : valueField;
      const labelFieldName = typeof labelField === 'function' ? labelField(item) : labelField;
      const extraData = extra ? extra(item) : {};
      const listItem = {
        [valueFieldName]: item.value,
        [labelFieldName]: item.label,
        ...extraData
      };
      return listItem;
    });
  }
  toMap(config) {
    if (!config) {
      return this.reduce((prev, cur) => {
        prev[cur.value] = cur.label;
        return prev;
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      {});
    }
    const {
      keySelector = 'value',
      valueSelector = 'label'
    } = config;
    return this.reduce((prev, cur) => {
      let key;
      if (typeof keySelector === 'function') {
        key = keySelector(cur);
      } else {
        key = cur[keySelector];
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let value;
      if (typeof valueSelector === 'function') {
        value = valueSelector(cur);
      } else {
        value = cur[valueSelector];
      }
      prev[key] = value;
      return prev;
    }, {});
  }

  /** Stub method, only for typing usages, not for runtime calling */
  get valueType() {
    throw new Error(this._runtimeError('valueType'));
  }

  /** Stub method, only for typing usages, not for runtime calling */
  get keyType() {
    throw new Error(this._runtimeError('keyType'));
  }

  /** Stub method, only for typing usages, not for runtime calling */
  get rawType() {
    throw new Error(this._runtimeError('rawType'));
  }
}

/**
 * - **EN:** Enum item collection interface, excluding members inherited from the array
 * - **CN:** \u679A\u4E3E\u9879\u96C6\u5408\u63A5\u53E3\uFF0C\u4E0D\u5305\u542B\u4ECE\u6570\u7EC4\u96C6\u6210\u7684\u6210\u5458
 *
 * @template T The type of enum initialization | \u679A\u4E3E\u521D\u59CB\u5316\u7684\u7C7B\u578B
 * @template K The type of enum keys | \u679A\u4E3E\u952E\u7684\u7C7B\u578B
 * @template V The type of enum values | \u679A\u4E3E\u503C\u7684\u7C7B\u578B
 *
 * @interface IEnumItems
 */

// typeof IS_ENUM_ITEMS | typeof ITEMS | typeof KEYS | typeof VALUES | 'labels' | 'meta' | 'named'

/** More options for the options method */

function parseKeys(raw) {
  return Object.keys(raw).filter(k => !(/^-?\\d+$/.test(k) && k === \`\${raw[raw[k]] ?? ''}\`));
}
function parseEnumItem(init, key) {
  let value;
  let label;
  if (init != null) {
    if (typeof init === 'number' || typeof init === 'string' || typeof init === 'symbol') {
      value = init;
      label = key;
    } else if (typeof init === 'object') {
      // Initialize using object
      if (Object.prototype.toString.call(init) === '[object Object]') {
        if ('value' in init && Object.keys(init).some(k => k === 'value')) {
          // type of {value, label}
          value = init.value ?? key;
          if ('label' in init && Object.keys(init).some(k => k === 'label')) {
            label = init.label;
          } else {
            label = key;
          }
        } else if ('label' in init && Object.keys(init).some(k => k === 'label')) {
          // typeof {label}
          value = key;
          label = init.label ?? key;
        } else {
          // {} empty object
          value = key;
          label = key;
        }
      } else {
        // Probably Date, RegExp and other primitive types
        value = init;
        label = key;
      }
    } else {
      throw new Error(\`Invalid enum item: \${JSON.stringify(init)}\`);
    }
  } else {
    value = key;
    label = key;
  }
  return {
    value,
    label
  };
}
//# sourceMappingURL=enum-items.js.map
;// CONCATENATED MODULE: ./node_modules/enum-plus/es/enum-collection.js




/**
 * - **EN:** Enum collection extension base class, used to extend the Enums
 * - **CN:** \u679A\u4E3E\u96C6\u5408\u6269\u5C55\u57FA\u7C7B\uFF0C\u7528\u4E8E\u6269\u5C55\u679A\u4E3E
 */
// @ts-expect-error: because don't know which methods are added
// eslint-disable-next-line @typescript-eslint/no-extraneous-class
class EnumExtensionClass {}

/**
 * - **EN:** Enum collection
 * - **CN:** \u679A\u4E3E\u9879\u96C6\u5408
 */
class EnumCollectionClass extends EnumExtensionClass {
  __options__;
  // used for e2e serialization
  __items__;
  constructor(init = {}, options) {
    super();
    // Do not use class field here, because don't want print this field in Node.js
    Object.defineProperty(this, '__options__', {
      value: options,
      writable: false,
      enumerable: false,
      configurable: false
    });
    const keys = Object.keys(init);
    // Generate enum items array
    const items = new EnumItemsArray(init, options);
    Object.freeze(items);
    // @ts-expect-error: because use ITEMS to avoid naming conflicts in case of 'items' field name is taken
    this[keys.includes('items') ? ITEMS : 'items'] = items;
    Object.defineProperty(this, '__items__', {
      value: items,
      writable: false,
      enumerable: false,
      configurable: false
    });

    // @ts-expect-error: because use KEYS to avoid naming conflicts in case of 'keys' field name is taken
    this[keys.includes('keys') ? KEYS : 'keys'] = items[KEYS];

    // @ts-expect-error: because use VALUES to avoid naming conflicts in case of 'values' field name is taken
    this[keys.includes('values') ? VALUES : 'values'] = items[VALUES];

    // @ts-expect-error: because use NAMED to avoid naming conflicts in case of 'named' field name is taken
    this[keys.includes('named') ? NAMED : 'named'] = items.named;

    // @ts-expect-error: because use META to avoid naming conflicts in case of 'meta' field name is taken
    this[keys.includes('meta') ? META : 'meta'] = items.meta;

    // Add keys to the instance, allows picking enum values by keys
    items.forEach(item => {
      // @ts-expect-error: because of dynamic property
      this[item.key] = item.value;
    });

    // @ts-expect-error: because use LABELS to avoid naming conflicts in case of 'labels' field name is taken
    Object.defineProperty(this, keys.includes('labels') ? LABELS : 'labels', {
      enumerable: true,
      configurable: false,
      get: function () {
        return this.__items__.labels;
      }
    });
    Object.freeze(this);
  }
  /**
   * - **EN:** A boolean value indicates that this is an enum collection instance.
   * - **CN:** \u5E03\u5C14\u503C\uFF0C\u8868\u793A\u8FD9\u662F\u4E00\u4E2A\u679A\u4E3E\u96C6\u5408\u5B9E\u4F8B
   */
  // Do not use readonly field here, because don't want print this field in Node.js
  // eslint-disable-next-line @typescript-eslint/class-literal-property-style
  get [IS_ENUM]() {
    return true;
  }
  /**
   * - **EN:** Get the options to initialize the enum.
   * - **CN:** \u83B7\u53D6\u521D\u59CB\u5316\u679A\u4E3E\u65F6\u7684\u9009\u9879
   */
  get [ENUM_OPTIONS]() {
    return this.__options__;
  }
  [Symbol.hasInstance](instance) {
    return instance instanceof this.__items__;
  }
  /**
   * The enum collection name, supports localization. Note that it usually returns a string, but if
   * a custom \`localize\` function is set, the return value may vary depending on the implementation
   * of the method.
   *
   * - **CN:** \u679A\u4E3E\u96C6\u5408\u663E\u793A\u540D\u79F0\uFF0C\u652F\u6301\u672C\u5730\u5316\u3002\u6CE8\u610F\uFF0C\u901A\u5E38\u60C5\u51B5\u4E0B\u8FD4\u56DE\u7684\u662F\u5B57\u7B26\u4E32\uFF0C\u4F46\u5982\u679C\u8BBE\u7F6E\u4E86\u81EA\u5B9A\u4E49\u7684 \`localize\` \u51FD\u6570\uFF0C\u5219\u8FD4\u56DE\u503C\u53EF\u80FD\u6709\u6240\u4E0D\u540C\uFF0C\u53D6\u51B3\u4E8E\u65B9\u6CD5\u7684\u5B9E\u73B0
   *
   * @returns {string | undefined} The localized name of the enum collection, or undefined if not
   *   set.
   */
  get name() {
    if (typeof this.__options__?.name === 'function') {
      return this.__options__.name(undefined);
    }
    const localize = this.__options__?.localize ?? localizer.localize;
    if (typeof localize === 'function') {
      return localize(this.__options__?.name);
    }
    return this.__options__?.name;
  }
  label(keyOrValue) {
    return this.__items__.label(keyOrValue);
  }
  key(value) {
    return this.__items__.key(value);
  }
  raw(value) {
    if (value != null) {
      return this.__items__.raw(value);
    } else {
      return this.__items__.raw();
    }
  }
  has(keyOrValue) {
    return this.__items__.has(keyOrValue);
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  findBy(...rest) {
    return this.__items__.findBy(...rest);
  }
  toList(config) {
    return this.__items__.toList(config);
  }
  toMap(config) {
    return this.__items__.toMap(config);
  }
  get valueType() {
    return this.__items__.valueType;
  }
  get keyType() {
    return this.__items__.keyType;
  }
  get rawType() {
    return this.__items__.rawType;
  }
}
//# sourceMappingURL=enum-collection.js.map
;// CONCATENATED MODULE: ./node_modules/enum-plus/es/enum.js




/**
 * - **EN:** Create an enum collection
 * - **CN:** \u521B\u5EFA\u4E00\u4E2A\u679A\u4E3E\u96C6\u5408
 */
const Enum = (init, options) => {
  if (Array.isArray(init)) {
    const initMap = getInitMapFromArray(init, options);
    return new EnumCollectionClass(initMap, options);
  } else {
    return new EnumCollectionClass(init, options);
  }
};

/*
 * Get or set the global localization function.
 * Use defineProperty here to prevent circular dependencies.
 */
// Enum.config = {};
Object.defineProperty(Enum, 'config', {
  get: function () {
    return internalConfig;
  },
  enumerable: true,
  configurable: false
});
Object.defineProperty(Enum, 'localize', {
  get: function () {
    return localizer.localize;
  },
  set: function (localize) {
    localizer.localize = localize;
  },
  enumerable: true,
  configurable: false
});
Enum.extends = function (obj) {
  if (obj !== undefined && Object.prototype.toString.call(obj) !== '[object Object]') {
    throw new Error('The extension of Enum must be an object');
  }
  Object.defineProperties(EnumExtensionClass.prototype, Object.getOwnPropertyDescriptors(obj));
};
// eslint-disable-next-line @typescript-eslint/no-explicit-any
Enum.install = (plugin, options) => {
  plugin(options, Enum);
};
// eslint-disable-next-line @typescript-eslint/no-explicit-any
Enum.isEnum = value => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return Boolean(value && typeof value === 'object' && value[IS_ENUM] === true);
};
Object.defineProperty(Enum, Symbol.hasInstance, {
  value: function (instance) {
    return Enum.isEnum(instance);
  },
  writable: false,
  enumerable: false,
  configurable: true
});
function getInitMapFromArray(init, options) {
  const {
    getValue = 'value',
    getLabel = 'label',
    getKey = 'key'
  } = options ?? {};
  return init.reduce((acc, item) => {
    const value = typeof getValue === 'function' ? getValue(item) : item[getValue];
    const label = typeof getLabel === 'function' ? getLabel(item) : item[getLabel];
    let key = undefined;
    if (getKey) {
      key = typeof getKey === 'function' ? getKey(item) : item[getKey];
    }
    acc[key ?? value] = {
      ...item,
      label: label || (key ?? '') || (value != null ? value.toString() : value),
      value
    };
    return acc;
  }, {});
}

/**
 * - **EN:** A generic enum type that can be used to represent any enum collection
 * - **CN:** \u4E00\u4E2A\u901A\u7528\u679A\u4E3E\u7C7B\u578B\uFF0C\u53EF\u4EE5\u7528\u6765\u8868\u793A\u4EFB\u4F55\u679A\u4E3E\u96C6\u5408
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any

// @ts-expect-error: because T does not satisfy EnumInit<K, V>
// eslint-disable-next-line @typescript-eslint/no-explicit-any

/**
 * - **EN:** Represents an enumeration collection, which includes all the items in the enumeration and
 *   provides methods to access them.
 * - **CN:** \u8868\u793A\u4E00\u4E2A\u679A\u4E3E\u96C6\u5408\uFF0C\u5305\u542B\u4E86\u679A\u4E3E\u4E2D\u7684\u6240\u6709\u9879\uFF0C\u5E76\u63D0\u4F9B\u8BBF\u95EE\u5B83\u4EEC\u7684\u65B9\u6CD5\u3002
 */

/**
 * - **EN:** Enum initialization options
 * - **CN:** \u679A\u4E3E\u521D\u59CB\u5316\u9009\u9879
 */

/**
 * - **EN:** Represent the Enum plugin that enhances the functionality of the global Enum by adding
 *   new methods or properties.
 * - **CN:** \u8868\u793A\u589E\u5F3AEnum\u7C7B\u529F\u80FD\u7684\u63D2\u4EF6\uFF0C\u901A\u8FC7\u6DFB\u52A0\u65B0\u65B9\u6CD5\u6216\u5C5E\u6027
 *
 * @param options The options for the plugin | \u63D2\u4EF6\u7684\u9009\u9879
 * @param Enum The Enum global method | Enum\u5168\u5C40\u65B9\u6CD5
 */
//# sourceMappingURL=enum.js.map
;// CONCATENATED MODULE: ./src/utils/enums.ts

var FileUploadStatusEnum = Enum({
  0: {
    value: 0,
    label: '\u7B49\u5F85\u4E0A\u4F20',
    color: 'yellow'
  },
  1: {
    value: 1,
    label: '\u4E0A\u4F20\u4E2D',
    color: 'blue'
  },
  2: {
    value: 2,
    label: '\u4E0A\u4F20\u6210\u529F',
    color: 'green'
  },
  '-1': {
    value: -1,
    label: '\u4E0A\u4F20\u5931\u8D25',
    color: 'red'
  }
});
var StatusEnum = Enum({
  0: {
    value: 0,
    label: '\u5F85\u5904\u7406',
    color: 'yellow'
  },
  1: {
    value: 1,
    label: '\u5DF2\u5904\u7406',
    color: 'green'
  }
});
// EXTERNAL MODULE: ./src/components/NewMessage/index.tsx
var NewMessage = __webpack_require__(95407);
// EXTERNAL MODULE: ./node_modules/@umijs/babel-preset-umi/node_modules/@babel/runtime/helpers/regeneratorRuntime.js
var regeneratorRuntime = __webpack_require__(15009);
var regeneratorRuntime_default = /*#__PURE__*/__webpack_require__.n(regeneratorRuntime);
// EXTERNAL MODULE: ./node_modules/@umijs/babel-preset-umi/node_modules/@babel/runtime/helpers/asyncToGenerator.js
var asyncToGenerator = __webpack_require__(99289);
var asyncToGenerator_default = /*#__PURE__*/__webpack_require__.n(asyncToGenerator);
// EXTERNAL MODULE: ./node_modules/@umijs/babel-preset-umi/node_modules/@babel/runtime/helpers/classCallCheck.js
var classCallCheck = __webpack_require__(12444);
var classCallCheck_default = /*#__PURE__*/__webpack_require__.n(classCallCheck);
// EXTERNAL MODULE: ./node_modules/@umijs/babel-preset-umi/node_modules/@babel/runtime/helpers/createClass.js
var createClass = __webpack_require__(72004);
var createClass_default = /*#__PURE__*/__webpack_require__.n(createClass);
;// CONCATENATED MODULE: ./src/components/UploadModal/request-queue.js




var RequestQueue = /*#__PURE__*/function () {
  function RequestQueue() {
    var concurrency = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 1;
    classCallCheck_default()(this, RequestQueue);
    this.concurrency = concurrency; // \u540C\u65F6\u5E76\u53D1\u6570
    this.queue = [];
    this.running = 0;
    this.processing = false; // \u6807\u8BB0\u662F\u5426\u6B63\u5728\u5904\u7406\u961F\u5217
  }
  createClass_default()(RequestQueue, [{
    key: "stop",
    value: function stop() {
      this.queue = [];
      this.running = 0;
      this.processing = false;
    }
  }, {
    key: "add",
    value: function () {
      var _add = asyncToGenerator_default()( /*#__PURE__*/regeneratorRuntime_default()().mark(function _callee(requestFunction) {
        return regeneratorRuntime_default()().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              if (!(typeof requestFunction !== 'function')) {
                _context.next = 2;
                break;
              }
              throw new Error('requestFunction must be a function');
            case 2:
              this.queue.push(requestFunction);
              if (this.processing) {
                _context.next = 8;
                break;
              }
              this.processing = true;
              _context.next = 7;
              return this.runQueue();
            case 7:
              this.processing = false;
            case 8:
            case "end":
              return _context.stop();
          }
        }, _callee, this);
      }));
      function add(_x) {
        return _add.apply(this, arguments);
      }
      return add;
    }()
  }, {
    key: "runQueue",
    value: function () {
      var _runQueue = asyncToGenerator_default()( /*#__PURE__*/regeneratorRuntime_default()().mark(function _callee3() {
        var _this = this;
        var _loop;
        return regeneratorRuntime_default()().wrap(function _callee3$(_context4) {
          while (1) switch (_context4.prev = _context4.next) {
            case 0:
              _loop = /*#__PURE__*/regeneratorRuntime_default()().mark(function _loop() {
                var requestFunction;
                return regeneratorRuntime_default()().wrap(function _loop$(_context3) {
                  while (1) switch (_context3.prev = _context3.next) {
                    case 0:
                      _this.running++;
                      requestFunction = _this.queue.shift(); // \u4F7F\u7528 Promise \u6765\u907F\u514D\u76F4\u63A5\u5728\u5FAA\u73AF\u4E2D await
                      Promise.resolve().then( /*#__PURE__*/asyncToGenerator_default()( /*#__PURE__*/regeneratorRuntime_default()().mark(function _callee2() {
                        return regeneratorRuntime_default()().wrap(function _callee2$(_context2) {
                          while (1) switch (_context2.prev = _context2.next) {
                            case 0:
                              _context2.next = 2;
                              return requestFunction();
                            case 2:
                            case "end":
                              return _context2.stop();
                          }
                        }, _callee2);
                      })))["finally"](function () {
                        _this.running--;
                        if (_this.queue.length > 0 && _this.running < _this.concurrency) {
                          _this.runQueue(); // \u7EE7\u7EED\u5904\u7406\u961F\u5217
                        }
                      });
                    case 3:
                    case "end":
                      return _context3.stop();
                  }
                }, _loop);
              });
            case 1:
              if (!(this.running < this.concurrency && this.queue.length > 0)) {
                _context4.next = 5;
                break;
              }
              return _context4.delegateYield(_loop(), "t0", 3);
            case 3:
              _context4.next = 1;
              break;
            case 5:
            case "end":
              return _context4.stop();
          }
        }, _callee3, this);
      }));
      function runQueue() {
        return _runQueue.apply(this, arguments);
      }
      return runQueue;
    }()
  }]);
  return RequestQueue;
}();
/* harmony default export */ var request_queue = (RequestQueue);
;// CONCATENATED MODULE: ./src/components/UploadModal/index.less?modules
// extracted by mini-css-extract-plugin
/* harmony default export */ var UploadModalmodules = ({"uploadModal":"uploadModal___RFywM","max":"max___XLezS","min":"min___qVyhT","title":"title___V6c5C","text":"text___hmd1e","btns":"btns___YInGy","table":"table___VNBsX","header":"header___Uoc7Z","body":"body____n7ru","listItem":"listItem___dds82","process":"process____GQ6F","name":"name____mVal"});
// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(85893);
;// CONCATENATED MODULE: ./src/components/UploadModal/index.tsx














// \u521B\u5EFA\u5168\u5C40\u4E0A\u4E0B\u6587


var UploadModalContext = /*#__PURE__*/(0,react.createContext)({});
var Queue = new request_queue(2);
var allowedExtensions = ['md', 'json', 'jsonl', 'csv', 'pdf', 'docx', 'doc', 'ppt', 'pptx', 'txt', 'xml', 'xlsx', 'xls', 'xlsd', 'xml', 'png', 'jpg', 'jpeg', 'bmp', 'mp3', 'wav', 'mp4'];
function UploadModalProvider(_ref) {
  var children = _ref.children;
  var inputRef = (0,react.useRef)();
  var _useState = (0,react.useState)(null),
    _useState2 = slicedToArray_default()(_useState, 2),
    refreshHandler = _useState2[0],
    setRefreshHandler = _useState2[1];
  var _useState3 = (0,react.useState)('hide'),
    _useState4 = slicedToArray_default()(_useState3, 2),
    visible = _useState4[0],
    setVisible = _useState4[1];
  var _useState5 = (0,react.useState)([]),
    _useState6 = slicedToArray_default()(_useState5, 2),
    uploadList = _useState6[0],
    setUploadList = _useState6[1];
  var showModal = (0,react.useCallback)(function () {
    var _inputRef$current;
    var refresh = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : function () {};
    setRefreshHandler(function () {
      return refresh();
    });
    (_inputRef$current = inputRef.current) === null || _inputRef$current === void 0 || _inputRef$current.click();
  }, []);

  // \u961F\u5217\u5355\u4F53
  var asyncTask = function asyncTask(file) {
    return function () {
      return new Promise(function (resolve) {
        var uid = file.customData.uid;
        var form = new FormData(); // FormData \u5BF9\u8C61
        form.append('file', file); // \u6587\u4EF6\u5BF9\u8C61
        var xhr = new XMLHttpRequest();
        xhr.upload.onprogress = function (evt) {
          (evt === null || evt === void 0 ? void 0 : evt.total) && updateUploadList(uid, {
            status: 1,
            percent: Math.round(evt.loaded / evt.total * 100)
          });
        };
        xhr.open('post', "/api/file/common/upload", true);
        xhr.setRequestHeader('Authorization', "Bearer ".concat(localStorage.getItem('accessToken') || ''));
        xhr.onload = function (res) {
          var target = res.target || {};
          var data = {};
          var response;
          try {
            response = target.response ? JSON.parse(target.response) : {};
          } catch (err) {
            // console.log(err);
          }
          if (target.status === 200) {
            var _response;
            if (((_response = response) === null || _response === void 0 ? void 0 : _response.code) === 200) {
              var _response2;
              data.data = (_response2 = response) === null || _response2 === void 0 ? void 0 : _response2.data;
              data.status = 2;
              data.percent = 100;
            } else {
              var _response3;
              data.status = -1;
              data.message = (_response3 = response) === null || _response3 === void 0 ? void 0 : _response3.message;
            }
          } else if (target.status === 504 && target.statusText.toLowerCase().includes('time-out')) {
            data.status = -1;
            data.message = '\u4E0A\u4F20\u8D85\u65F6';
          } else {
            var _response4;
            data.status = -1;
            data.message = ((_response4 = response) === null || _response4 === void 0 ? void 0 : _response4.message) || '\u672A\u77E5\u9519\u8BEF';
          }
          updateUploadList(uid, data);
          resolve(res);
        };
        xhr.onerror = function (err) {
          var target = err.target;
          updateUploadList(uid, {
            status: -1,
            message: target.readyState === 4 && target.status === 0 ? '\u7F51\u7EDC\u5F02\u5E38' : '\u672A\u77E5\u9519\u8BEF'
          });
          resolve(err);
        };
        xhr.onabort = function (err) {
          resolve(err);
        };
        xhr.send(form);
        updateUploadList(uid, {
          xhr: xhr,
          status: 1
        });
      });
    };
  };
  var updateUploadList = function updateUploadList(uid, data) {
    setUploadList(function (list) {
      return list.map(function (file) {
        if (file.customData.uid === uid) {
          file.customData = objectSpread2_default()(objectSpread2_default()({}, file.customData), data);
          if (data.status === 2) {
            var _file$customData$refr, _file$customData;
            (_file$customData$refr = (_file$customData = file.customData).refreshHandler) === null || _file$customData$refr === void 0 || _file$customData$refr.call(_file$customData, file);
          }
        }
        return file;
      });
    });
  };

  // \u53D6\u6D88\u7F51\u7EDC\u8BF7\u6C42
  var cancleUploadFile = function cancleUploadFile(file) {
    var _file$customData2 = file.customData,
      xhr = _file$customData2.xhr,
      status = _file$customData2.status;
    if (xhr && xhr.abort && status === 1) xhr.abort();
  };
  var fileChange = function fileChange() {
    var _inputRef$current2;
    var files = Array.prototype.slice.call((_inputRef$current2 = inputRef.current) === null || _inputRef$current2 === void 0 ? void 0 : _inputRef$current2.files);
    inputRef.current.value = '';
    if ((files === null || files === void 0 ? void 0 : files.length) > 10) {
      NewMessage/* default */.Z.error('\u4E00\u6B21\u6700\u591A\u53EA\u80FD\u4E0A\u4F2010\u4E2A\u6587\u4EF6\uFF01');
      return;
    }
    if (files.length) {
      var taskList = [];
      var addUplodList = [];
      var sizeErrorFiles = [];
      var typeErrorFiles = [];
      files.forEach(function (file, i) {
        var size = file.size,
          name = file.name;
        var index = name.lastIndexOf('.');
        var suffer = name.substring(+index + 1, name.length).toLowerCase();
        var uid = "".concat(new Date().valueOf()).concat(i);
        if (size / 1024 / 1024 / 1024 > 1) {
          sizeErrorFiles.push(file);
        } else if (!allowedExtensions.includes(suffer)) {
          typeErrorFiles.push(file);
        } else {
          var fileSize = '';
          if (size > 1024 * 1024 * 1024) {
            fileSize = "".concat((Math.round(size * 100 / (1024 * 1024 * 1024)) / 100).toString(), " GB");
          } else if (size > 1024 * 1024) {
            fileSize = "".concat((Math.round(size * 100 / (1024 * 1024)) / 100).toString(), " MB");
          } else {
            fileSize = "".concat((Math.round(size * 100 / 1024) / 100).toString(), " KB");
          }
          file.customData = {
            message: '',
            status: 0,
            name: name,
            size: size,
            uid: uid,
            fileSize: fileSize,
            refreshHandler: refreshHandler
          };
          taskList.push(asyncTask(file));
          addUplodList.push(file);
        }
      });
      if (sizeErrorFiles.length) {
        NewMessage/* default */.Z.error("\\"".concat(sizeErrorFiles[0].name, "\\"\\u7B49").concat(sizeErrorFiles.length, "\\u4E2A\\u6587\\u4EF6\\u8D85\\u51FA1G\\uFF0C\\u6587\\u4EF6\\u5DF2\\u8FC7\\u6EE4\\uFF01"));
      }
      if (typeErrorFiles.length) {
        NewMessage/* default */.Z.error("\\"".concat(typeErrorFiles[0].name, "\\"\\u7B49").concat(typeErrorFiles.length, "\\u4E2A\\u6587\\u4EF6\\u7C7B\\u578B\\u4E0D\\u7B26\\u5408\\u8981\\u6C42\\uFF0C\\u6587\\u4EF6\\u5DF2\\u8FC7\\u6EE4\\uFF01"));
      }
      if (taskList.length) {
        var newUploadList = [].concat(toConsumableArray_default()(uploadList), addUplodList);
        setUploadList(newUploadList);
        taskList.forEach(function (it) {
          Queue.add(it);
        });
        visible === 'hide' && setVisible('max');
      }
    }
  };
  var close = function close() {
    if (uploadList.some(function (it) {
      return [0, 1].includes(it.customData.status);
    })) {
      modal/* default */.Z.confirm({
        icon: /*#__PURE__*/(0,jsx_runtime.jsx)(ExclamationCircleFilled/* default */.Z, {
          style: {
            fontSize: '20px',
            color: '#FAAD14',
            marginTop: '2px',
            marginRight: '8px'
          }
        }),
        width: 428,
        className: 'confirmModal',
        title: "\\u662F\\u5426\\u5B8C\\u6210\\u6B63\\u5728\\u4E0A\\u4F20\\u7684\\u6587\\u4EF6\\u540E\\u79BB\\u5F00\\uFF1F",
        content: '\u79BB\u5F00\u540E\uFF0C\u5217\u8868\u4E2D\u672A\u5B8C\u6210\u7684\u6587\u4EF6\u5C06\u653E\u5F03\u4E0A\u4F20\u3002',
        cancelText: '\u786E\u8BA4\u79BB\u5F00',
        okText: '\u7EE7\u7EED',
        onCancel: function onCancel() {
          Queue.stop();
          uploadList.forEach(function (file) {
            cancleUploadFile(file);
          });
          setVisible('hide');
          setUploadList([]);
        }
      });
    } else {
      setVisible('hide');
      setUploadList([]);
    }
  };
  var handlerBeforeunload = function handlerBeforeunload(event) {
    if (uploadList.some(function (it) {
      return [0, 1].includes(it.customData.status);
    })) {
      event.preventDefault();
      event.returnValue = '\u79BB\u5F00\u540E\uFF0C\u5217\u8868\u4E2D\u672A\u5B8C\u6210\u7684\u6587\u4EF6\u5C06\u653E\u5F03\u4E0A\u4F20\u3002';
    }
  };
  (0,react.useEffect)(function () {
    if (visible !== 'hide') {
      window.addEventListener('beforeunload', handlerBeforeunload);
    } else {
      window.removeEventListener('beforeunload', handlerBeforeunload);
    }
  }, [visible]);
  return /*#__PURE__*/(0,jsx_runtime.jsxs)(UploadModalContext.Provider, {
    value: {
      showModal: showModal
    },
    children: [children, /*#__PURE__*/(0,react_dom.createPortal)( /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
      className: UploadModalmodules.uploadModal,
      children: [/*#__PURE__*/(0,jsx_runtime.jsx)("input", {
        ref: inputRef,
        style: {
          display: 'none',
          width: 0,
          height: 0
        },
        type: "file",
        accept: allowedExtensions.join(','),
        multiple: true,
        onChange: function onChange() {
          return fileChange();
        }
      }), visible !== 'hide' && /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: [visible === 'max' ? UploadModalmodules.max : '', visible === 'min' ? UploadModalmodules.min : ''].join(' '),
        children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: UploadModalmodules.title,
          children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
            className: UploadModalmodules.text,
            children: ["\\u6B63\\u5728\\u4E0A\\u4F20\\uFF08", uploadList.filter(function (item) {
              return [0, 1].includes(item.customData.status);
            }).length, "/", uploadList.length, "\\uFF09"]
          }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
            className: UploadModalmodules.btns,
            children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
              onClick: function onClick() {
                if (visible === 'max') {
                  setVisible('min');
                } else {
                  setVisible('max');
                }
              },
              children: /*#__PURE__*/(0,jsx_runtime.jsx)(components/* CustomIcon */.d3, {
                style: {
                  marginRight: 8
                },
                iconName: visible === 'max' ? 'icon-tishi_jianhao_moren' : 'icon-tongyong_quanping'
              })
            }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
              onClick: close,
              children: /*#__PURE__*/(0,jsx_runtime.jsx)(components/* CustomIcon */.d3, {
                iconName: "icon-tishi_chahao_moren"
              })
            })]
          })]
        }), visible === 'max' && /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: UploadModalmodules.table,
          children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
            className: UploadModalmodules.header,
            children: [/*#__PURE__*/(0,jsx_runtime.jsx)("div", {
              children: "\\u6587\\u4EF6\\u540D\\u79F0"
            }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
              children: "\\u6587\\u4EF6\\u5927\\u5C0F"
            }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
              children: "\\u72B6\\u6001"
            })]
          }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: UploadModalmodules.body,
            children: /*#__PURE__*/(0,jsx_runtime.jsx)((react_list_default()), {
              itemRenderer: function itemRenderer(index) {
                var _FileUploadStatusEnum, _FileUploadStatusEnum2;
                var customData = uploadList[index].customData;
                return /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
                  className: UploadModalmodules.listItem,
                  children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
                    children: [customData.status === 1 && /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
                      className: UploadModalmodules.process,
                      style: {
                        width: "".concat(customData.percent, "%")
                      }
                    }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
                      className: UploadModalmodules.name,
                      title: customData.name,
                      children: customData.name
                    })]
                  }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
                    children: customData.fileSize
                  }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
                    children: /*#__PURE__*/(0,jsx_runtime.jsx)(components/* NewTag */.PS, {
                      color: (_FileUploadStatusEnum = FileUploadStatusEnum.raw(customData.status)) === null || _FileUploadStatusEnum === void 0 ? void 0 : _FileUploadStatusEnum.color,
                      content: (_FileUploadStatusEnum2 = FileUploadStatusEnum.raw(customData.status)) === null || _FileUploadStatusEnum2 === void 0 ? void 0 : _FileUploadStatusEnum2.label
                    })
                  })]
                }, customData.uid);
              },
              length: uploadList.length,
              type: "uniform"
            })
          })]
        })]
      })]
    }), document.body)]
  });
}
var useUploadModal = function useUploadModal() {
  var context = useContext(UploadModalContext);
  if (!context) {
    throw new Error('useUploadModal must be used within a UploadModalProvider');
  }
  return context;
};
;// CONCATENATED MODULE: ./config/routes.ts
/* harmony default export */ var config_routes = ([{
  path: '/',
  redirect: '/index',
  layout: false
}, {
  path: '/index',
  component: '@/pages/Index'
}, {
  path: '/*',
  component: '404'
}]);
;// CONCATENATED MODULE: ./config/system.ts
var Titles = {
  title: '\u5B66\u751F\u6210\u7EE9\u5206\u6790\u5E73\u53F0'
};
;// CONCATENATED MODULE: ./config/theme.ts
// \u53EF\u901A\u8FC7Ant Design\u5B9A\u5236\u4E3B\u9898 - https://ant-design.antgroup.com/theme-editor-cn#Color
/* harmony default export */ var theme = ({
  colorPrimary: '#0052D9',
  // \u4E3B\u9898\u8272
  colorPrimaryHover: '#266FE8',
  // \u4E3B\u8272\u68AF\u5EA6\u4E0B\u7684\u60AC\u6D6E\u6001
  colorPrimaryActive: '#0034B5',
  // \u4E3B\u8272\u68AF\u5EA6\u4E0B\u7684\u6DF1\u8272\u6FC0\u6D3B\u6001
  colorPrimaryText: '#0052D9',
  // \u4E3B\u8272\u68AF\u5EA6\u4E0B\u7684\u6587\u672C\u989C\u8272
  colorPrimaryTextActive: '#0034B5',
  // \u4E3B\u8272\u68AF\u5EA6\u4E0B\u7684\u6587\u672C\u6FC0\u6D3B\u6001
  colorPrimaryTextHover: '#266FE8',
  // \u4E3B\u8272\u68AF\u5EA6\u4E0B\u7684\u6587\u672C\u60AC\u6D6E\u6001

  colorInfo: '#0052D9',
  colorInfoHover: '#266FE8',
  colorInfoActive: '#0034B5',
  fontFamily: 'PingFang SC',
  colorError: '#E34D59',
  colorSuccess: '#00A870',
  colorWarning: '#FFAD0D',
  colorText: 'rgba(0, 0, 0, 0.85)',
  colorBgMask: 'rgba(0, 0, 0, 0.5)',
  colorWarningBorder: 'transparent',
  colorSuccessBorder: 'transparent',
  colorErrorBorder: 'transparent'
});
// EXTERNAL MODULE: ./node_modules/@umijs/babel-preset-umi/node_modules/@babel/runtime/helpers/createForOfIteratorHelper.js
var createForOfIteratorHelper = __webpack_require__(64599);
var createForOfIteratorHelper_default = /*#__PURE__*/__webpack_require__.n(createForOfIteratorHelper);
// EXTERNAL MODULE: ./node_modules/lodash/lodash.js
var lodash = __webpack_require__(96486);
;// CONCATENATED MODULE: ./src/assets/images/back.png
var back_namespaceObject = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoBAMAAAB+0KVeAAAAG1BMVEUAAAC3t7e3t7evr6+3t7e4uLi2tra3t7e3t7drn0mOAAAACHRSTlMAn88QgK+QYC23KLMAAABCSURBVCjPYxgswACLGLMKFkGjDgdMhRodClgUNhlgUag8uBR2BArCQQFEMKMDGQjgFMTUjrCIkJMGuVIHrIlhEAMAn4YqRmBFTeYAAAAASUVORK5CYII=";
;// CONCATENATED MODULE: ./src/layouts/index.less?modules
// extracted by mini-css-extract-plugin
/* harmony default export */ var layoutsmodules = ({"ellipsis":"ellipsis___XUatr","ellipsis2":"ellipsis2___DRWi8","confirmModal":"confirmModal___pvsQ4","ant-modal-confirm-btns":"ant-modal-confirm-btns___Bnsjl","ant-modal-content":"ant-modal-content___Z5oeS","ant-modal-body":"ant-modal-body___LwCpF","ant-modal-confirm-body":"ant-modal-confirm-body___Atzov","ant-modal-confirm-title":"ant-modal-confirm-title___OHiX8","ant-modal-confirm-content":"ant-modal-confirm-content___bJJHN","ant-modal-confirm-paragraph":"ant-modal-confirm-paragraph___Pxchj","errorModal":"errorModal___zt87I","ant-modal-close":"ant-modal-close___DcCM0","controlledModal":"controlledModal___gfNFo","ant-modal":"ant-modal___rL2Vq","ant-modal-header":"ant-modal-header___JiBBg","ant-modal-title":"ant-modal-title___jBLaL","ant-modal-footer":"ant-modal-footer___PgllS","chartsTooltipBox":"chartsTooltipBox___ALe9j","title":"title___ReWol","item":"item___KIZD4","itemName":"itemName___lLsId","bar":"bar___wpDWd","line":"line___bkaQy","itemValue":"itemValue___U9AIu","wrapper":"wrapper___cj0WJ","sider":"sider___MOOiy","collapsed":"collapsed___jZS_r","icon":"icon___swucK","header":"header___KgVbf","logo":"logo___YRUKa","content":"content___FEk3q","breadCrumbs":"breadCrumbs___piAu2","avatarWrapper":"avatarWrapper___dfpNJ","avatar":"avatar___RsXGV","name":"name___C0YuG","spanStyle":"spanStyle___dyodF"});
;// CONCATENATED MODULE: ./src/layouts/breadcrumb.tsx









// \u6DFB\u52A0\u4E00\u4E2A\u8F85\u52A9\u51FD\u6570\u6765\u5339\u914D URL



var matchUrl = function matchUrl(pattern, url) {
  var _pattern$split = pattern.split('?'),
    _pattern$split2 = slicedToArray_default()(_pattern$split, 2),
    patternPath = _pattern$split2[0],
    patternQuery = _pattern$split2[1];
  var _url$split = url.split('?'),
    _url$split2 = slicedToArray_default()(_url$split, 2),
    urlPath = _url$split2[0],
    urlQuery = _url$split2[1];
  // \u5982\u679C\u6A21\u5F0F\u4E2D\u5305\u542B\u67E5\u8BE2\u53C2\u6570
  if (pattern.includes('?')) {
    // \u9996\u5148\u68C0\u67E5\u8DEF\u5F84\u90E8\u5206\u662F\u5426\u5339\u914D
    if (!(0,_umi_production_exports.matchPath)(patternPath, urlPath)) {
      return false;
    }

    // \u68C0\u67E5\u67E5\u8BE2\u53C2\u6570
    var patternParams = new URLSearchParams(patternQuery);
    var urlParams = new URLSearchParams(urlQuery);

    // \u68C0\u67E5\u6A21\u5F0F\u4E2D\u7684\u6240\u6709\u67E5\u8BE2\u53C2\u6570\u662F\u5426\u90FD\u5B58\u5728\u4E8E URL \u4E2D\uFF0C\u5E76\u4E14\u503C\u76F8\u5339\u914D
    var _iterator = createForOfIteratorHelper_default()(patternParams),
      _step;
    try {
      for (_iterator.s(); !(_step = _iterator.n()).done;) {
        var _step$value = slicedToArray_default()(_step.value, 2),
          key = _step$value[0],
          value = _step$value[1];
        if (urlParams.get(key) !== value) {
          return false;
        }
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
    return true;
  }
  // \u5982\u679C\u6CA1\u6709\u67E5\u8BE2\u53C2\u6570\uFF0C\u4F7F\u7528\u7B80\u5355\u7684 includes \u68C0\u67E5
  return (0,_umi_production_exports.matchPath)(patternPath, urlPath);
};

// \u9012\u5F52\u904D\u5386routes\u83B7\u53D6breadcrumb\u914D\u7F6E
var preProcessBreadcrumbs = function preProcessBreadcrumbs(_routes) {
  var breadcrumbs = {};
  var traverse = function traverse(routeList) {
    var parentPath = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
    routeList.forEach(function (route) {
      if (route.path && route.breadcrumb) {
        var fullPath = route.path.startsWith('/') ? route.path : parentPath + route.path;
        breadcrumbs[fullPath] = route.breadcrumb;
      }

      // \u9012\u5F52\u5904\u7406\u5B50\u8DEF\u7531
      if (route.routes && Array.isArray(route.routes)) {
        var currentPath = route.path && !route.path.startsWith('/') ? parentPath + route.path : parentPath;
        traverse(route.routes, currentPath);
      }
    });
  };
  traverse(_routes);
  return breadcrumbs;
};
var routeBreadcrumbs = preProcessBreadcrumbs(config_routes);
var getBreadCrumb = function getBreadCrumb(pathname, search, params) {
  var keys = Object.keys(routeBreadcrumbs);
  var url = pathname + search;
  var _routeBreadcrumbs = {};
  keys.forEach(function (key) {
    var item = routeBreadcrumbs[key];
    if (typeof item === 'function') _routeBreadcrumbs[key] = item({
      pathname: pathname,
      search: search,
      params: params
    });else _routeBreadcrumbs[key] = item;
  });
  var bc = keys.filter(function (pn) {
    var _get;
    return matchUrl((_get = (0,lodash.get)(_routeBreadcrumbs[pn], 'matchUrl')) !== null && _get !== void 0 ? _get : pn, url);
  }).map(function (pn) {
    return _routeBreadcrumbs[pn];
  });
  return bc[bc.length - 1];
};
var BreadCrumb = function BreadCrumb() {
  var location = (0,_umi_production_exports.useLocation)();
  var pathname = location.pathname,
    search = location.search;
  var params = (0,_umi_production_exports.useParams)();
  var breadCrumbs = (0,react.useMemo)(function () {
    return getBreadCrumb(pathname, search, params);
  }, [pathname, search, params]);
  return breadCrumbs !== null && breadCrumbs !== void 0 && breadCrumbs.label ? /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
    className: layoutsmodules.breadCrumbs,
    children: (breadCrumbs === null || breadCrumbs === void 0 ? void 0 : breadCrumbs.label) && /*#__PURE__*/(0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
      children: [(breadCrumbs === null || breadCrumbs === void 0 ? void 0 : breadCrumbs.backIcon) && /*#__PURE__*/(0,jsx_runtime.jsx)("img", {
        onClick: function onClick() {
          breadCrumbs !== null && breadCrumbs !== void 0 && breadCrumbs.backUrl ? _umi_production_exports.history.push(breadCrumbs.backUrl) : _umi_production_exports.history.go(-1);
        },
        src: back_namespaceObject,
        alt: ""
      }), /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
        children: breadCrumbs === null || breadCrumbs === void 0 ? void 0 : breadCrumbs.label
      })]
    })
  }) : /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
    style: {
      padding: '8px 0'
    }
  });
};
/* harmony default export */ var breadcrumb = (BreadCrumb);
;// CONCATENATED MODULE: ./src/layouts/index.tsx



















var layouts_Header = es_layout.Header,
  layouts_Content = es_layout.Content,
  layouts_Sider = es_layout.Sider;
var App = function App() {
  var dispatch = (0,_umi_production_exports.useDispatch)();
  var location = (0,_umi_production_exports.useLocation)();
  var params = (0,_umi_production_exports.useParams)();
  var _useState = (0,react.useState)([]),
    _useState2 = slicedToArray_default()(_useState, 2),
    openKeys = _useState2[0],
    setOpenKeys = _useState2[1];
  var _useState3 = (0,react.useState)([]),
    _useState4 = slicedToArray_default()(_useState3, 2),
    current = _useState4[0],
    setCurrent = _useState4[1];
  var _useState5 = (0,react.useState)(false),
    _useState6 = slicedToArray_default()(_useState5, 2),
    collapsed = _useState6[0],
    setCollapsed = _useState6[1];
  var _useSelector = (0,_umi_production_exports.useSelector)(function (state) {
      return state.globalModel;
    }),
    routes = _useSelector.routes,
    userInfo = _useSelector.userInfo;
  (0,react.useEffect)(function () {
    document.title = Titles.title;
    dispatch({
      type: 'globalModel/initial'
    });
  }, []);

  // \u5904\u7406\u83DC\u5355\u9ED8\u8BA4\u5C55\u5F00\u3001\u9009\u4E2D
  (0,react.useEffect)(function () {
    getOpenKeys(location.pathname);
    getCurrentKey(config_routes);
  }, [location]);

  // \u63A7\u5236\u83DC\u5355\u6743\u9650\uFF0C\u9632\u6B62\u8F93\u5165\u5730\u5740\u8BBF\u95EE
  (0,react.useEffect)(function () {
    // \u6839\u636E\u8DEF\u7531\uFF0C\u7528\u6237\u5224\u65AD\u662F\u5426\u663E\u793A\u83DC\u5355
  }, [userInfo, location.pathname]);
  var getOpenKeys = function getOpenKeys(pathname) {
    var routeSeg = pathname.split('/');
    var keys = [];
    var loop = function loop() {
      keys.push(routeSeg.join('/'));
      routeSeg.pop();
      if (routeSeg.length > 1) {
        loop();
      }
    };
    loop();
    setOpenKeys(toConsumableArray_default()(new Set([].concat(toConsumableArray_default()(openKeys), keys))));

    /**
     * \u5982\u679C\u5B58\u5728\u7236\u7EA7\u83DC\u5355key\u4E0D\u5305\u542B\u5728\u5B50\u96C6\u83DC\u5355key\u4E2D\u7684\u60C5\u51B5\uFF0C\u589E\u52A0\u4EE5\u4E0B\u903B\u8F91\u8865\u5145\u5904\u7406
     * \u4F8B\u5982\uFF1A\u7236\u7EA7\u83DC\u5355key\u4E3A /prod\uFF0C\u5B50\u96C6\u83DC\u5355key\u4E3A /product/list
     */

    // const routesMap: any = {};
    // const loopRoutes = (routes: any, parentPaths: any = []) => {
    //   routes.forEach((route: any) => {
    //     if (route.key) {
    //       route.parentPaths = [...parentPaths];
    //       routesMap[route.key] = route;
    //       if (route.children) {
    //         loopRoutes(route.children, [...route.parentPaths, route.key]);
    //       }
    //     }
    //   });
    // };
    // loopRoutes(cloneDeep(routes));

    // const newOpenKeys: string[] = [];
    // keys.forEach((key) => {
    //   const route = routesMap[key];
    //   if (route) {
    //     newOpenKeys.push(...route.parentPaths);
    //   }
    // });

    // setOpenKeys([...new Set([...openKeys, ...newOpenKeys])]);
  };
  var getCurrentKey = function getCurrentKey(list) {
    for (var i = 0; i < list.length; i++) {
      var item = list[i];
      if (item.path === '/*') continue;
      if (item.routes) {
        getCurrentKey(item.routes);
      }
      var match = (0,_umi_production_exports.matchPath)(item.path, location.pathname);
      if (match && !item.redirect) {
        var currentKey = item.path;
        if (typeof item.activeMenu === 'function') {
          currentKey = item.activeMenu({
            pathname: location.pathname,
            search: location.search,
            params: params
          });
        } else if (item.activeMenu) {
          currentKey = item.activeMenu;
        } else if (item.path.includes('/:')) {
          currentKey = match.pathname;
        }
        setCurrent(currentKey);
      }
    }
  };
  var selectChange = function selectChange(e) {
    _umi_production_exports.history.push(e.key);
  };
  var openChange = function openChange(e) {
    setOpenKeys(e);
  };
  var customizeRenderEmpty = function customizeRenderEmpty() {
    return /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
      style: {
        textAlign: 'center'
      },
      children: [/*#__PURE__*/(0,jsx_runtime.jsx)("img", {
        src: empty,
        width: 105
      }), " ", /*#__PURE__*/(0,jsx_runtime.jsx)("br", {}), /*#__PURE__*/(0,jsx_runtime.jsx)("p", {
        children: "\\u6682\\u65E0\\u6570\\u636E"
      })]
    });
  };
  return /*#__PURE__*/(0,jsx_runtime.jsx)(config_provider/* default */.ZP, {
    theme: {
      token: theme,
      components: {
        Alert: {
          withDescriptionPadding: '12px 16px'
        }
      }
    },
    renderEmpty: customizeRenderEmpty,
    locale: zh_CN/* default */.Z,
    children: /*#__PURE__*/(0,jsx_runtime.jsxs)(es_layout, {
      className: layoutsmodules.wrapper,
      children: [/*#__PURE__*/(0,jsx_runtime.jsx)(layouts_Header, {
        className: layoutsmodules.header,
        children: /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
          className: layoutsmodules.logo,
          children: /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
            children: Titles.title
          })
        })
      }), /*#__PURE__*/(0,jsx_runtime.jsxs)(es_layout, {
        children: [/*#__PURE__*/(0,jsx_runtime.jsxs)(layouts_Sider, {
          width: 200,
          collapsedWidth: 54,
          className: layoutsmodules.sider,
          collapsed: collapsed,
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)(menu/* default */.Z, {
            selectedKeys: current,
            openKeys: openKeys,
            onSelect: selectChange,
            onOpenChange: openChange,
            mode: "inline",
            items: routes
          }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
            className: layoutsmodules.collapsed,
            children: /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
              className: layoutsmodules.icon,
              onClick: function onClick() {
                setCollapsed(!collapsed);
              },
              children: !collapsed ? /*#__PURE__*/(0,jsx_runtime.jsx)(icons_MenuFoldOutlined, {}) : /*#__PURE__*/(0,jsx_runtime.jsx)(icons_MenuUnfoldOutlined, {})
            })
          })]
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)(es_layout, {
          className: layoutsmodules.content,
          style: {
            padding: '0 20px',
            position: 'relative'
          },
          children: [/*#__PURE__*/(0,jsx_runtime.jsx)(breadcrumb, {}), /*#__PURE__*/(0,jsx_runtime.jsx)(layouts_Content, {
            style: {
              paddingBottom: '30px'
            },
            children: (userInfo === null || userInfo === void 0 ? void 0 : userInfo.id) && /*#__PURE__*/(0,jsx_runtime.jsx)(UploadModalProvider, {
              children: /*#__PURE__*/(0,jsx_runtime.jsx)(_umi_production_exports.Outlet, {})
            })
          })]
        })]
      })]
    })
  });
};
/* harmony default export */ var layouts = (App);

//# sourceURL=webpack:///./src/layouts/index.tsx_+_25_modules?`)},33507:function(__unused_webpack_module,__webpack_exports__){"use strict";eval(`const genCollapseMotion = token => ({
  [token.componentCls]: {
    // For common/openAnimation
    [\`\${token.antCls}-motion-collapse-legacy\`]: {
      overflow: 'hidden',
      '&-active': {
        transition: \`height \${token.motionDurationMid} \${token.motionEaseInOut},
        opacity \${token.motionDurationMid} \${token.motionEaseInOut} !important\`
      }
    },
    [\`\${token.antCls}-motion-collapse\`]: {
      overflow: 'hidden',
      transition: \`height \${token.motionDurationMid} \${token.motionEaseInOut},
        opacity \${token.motionDurationMid} \${token.motionEaseInOut} !important\`
    }
  }
});
/* harmony default export */ __webpack_exports__.Z = (genCollapseMotion);

//# sourceURL=webpack:///./node_modules/antd/es/style/motion/collapse.js?`)},80037:function(__unused_webpack_module,exports,__webpack_require__){"use strict";eval(`

var _interopRequireDefault = (__webpack_require__(64836)["default"]);
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports["default"] = void 0;
var _zh_CN = _interopRequireDefault(__webpack_require__(5584));
var _default = exports["default"] = _zh_CN.default;

//# sourceURL=webpack:///./node_modules/antd/lib/calendar/locale/zh_CN.js?`)},5584:function(__unused_webpack_module,exports,__webpack_require__){"use strict";eval(`

var _interopRequireDefault = (__webpack_require__(64836)["default"]);
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports["default"] = void 0;
var _zh_CN = _interopRequireDefault(__webpack_require__(85369));
var _zh_CN2 = _interopRequireDefault(__webpack_require__(15704));
// \u7EDF\u4E00\u5408\u5E76\u4E3A\u5B8C\u6574\u7684 Locale
const locale = {
  lang: Object.assign({
    placeholder: '\u8BF7\u9009\u62E9\u65E5\u671F',
    yearPlaceholder: '\u8BF7\u9009\u62E9\u5E74\u4EFD',
    quarterPlaceholder: '\u8BF7\u9009\u62E9\u5B63\u5EA6',
    monthPlaceholder: '\u8BF7\u9009\u62E9\u6708\u4EFD',
    weekPlaceholder: '\u8BF7\u9009\u62E9\u5468',
    rangePlaceholder: ['\u5F00\u59CB\u65E5\u671F', '\u7ED3\u675F\u65E5\u671F'],
    rangeYearPlaceholder: ['\u5F00\u59CB\u5E74\u4EFD', '\u7ED3\u675F\u5E74\u4EFD'],
    rangeMonthPlaceholder: ['\u5F00\u59CB\u6708\u4EFD', '\u7ED3\u675F\u6708\u4EFD'],
    rangeQuarterPlaceholder: ['\u5F00\u59CB\u5B63\u5EA6', '\u7ED3\u675F\u5B63\u5EA6'],
    rangeWeekPlaceholder: ['\u5F00\u59CB\u5468', '\u7ED3\u675F\u5468']
  }, _zh_CN.default),
  timePickerLocale: Object.assign({}, _zh_CN2.default)
};
// should add whitespace between char in Button
locale.lang.ok = '\u786E\u5B9A';
// All settings at:
// https://github.com/ant-design/ant-design/blob/master/components/date-picker/locale/example.json
var _default = exports["default"] = locale;

//# sourceURL=webpack:///./node_modules/antd/lib/date-picker/locale/zh_CN.js?`)},82925:function(__unused_webpack_module,exports,__webpack_require__){"use strict";eval(`var __webpack_unused_export__;


var _interopRequireDefault = (__webpack_require__(64836)["default"]);
__webpack_unused_export__ = ({
  value: true
});
exports.Z = void 0;
var _zh_CN = _interopRequireDefault(__webpack_require__(74219));
var _zh_CN2 = _interopRequireDefault(__webpack_require__(80037));
var _zh_CN3 = _interopRequireDefault(__webpack_require__(5584));
var _zh_CN4 = _interopRequireDefault(__webpack_require__(15704));
const typeTemplate = '\${label}\u4E0D\u662F\u4E00\u4E2A\u6709\u6548\u7684\${type}';
const localeValues = {
  locale: 'zh-cn',
  Pagination: _zh_CN.default,
  DatePicker: _zh_CN3.default,
  TimePicker: _zh_CN4.default,
  Calendar: _zh_CN2.default,
  // locales for all components
  global: {
    placeholder: '\u8BF7\u9009\u62E9'
  },
  Table: {
    filterTitle: '\u7B5B\u9009',
    filterConfirm: '\u786E\u5B9A',
    filterReset: '\u91CD\u7F6E',
    filterEmptyText: '\u65E0\u7B5B\u9009\u9879',
    filterCheckAll: '\u5168\u9009',
    filterSearchPlaceholder: '\u5728\u7B5B\u9009\u9879\u4E2D\u641C\u7D22',
    emptyText: '\u6682\u65E0\u6570\u636E',
    selectAll: '\u5168\u9009\u5F53\u9875',
    selectInvert: '\u53CD\u9009\u5F53\u9875',
    selectNone: '\u6E05\u7A7A\u6240\u6709',
    selectionAll: '\u5168\u9009\u6240\u6709',
    sortTitle: '\u6392\u5E8F',
    expand: '\u5C55\u5F00\u884C',
    collapse: '\u5173\u95ED\u884C',
    triggerDesc: '\u70B9\u51FB\u964D\u5E8F',
    triggerAsc: '\u70B9\u51FB\u5347\u5E8F',
    cancelSort: '\u53D6\u6D88\u6392\u5E8F'
  },
  Modal: {
    okText: '\u786E\u5B9A',
    cancelText: '\u53D6\u6D88',
    justOkText: '\u77E5\u9053\u4E86'
  },
  Tour: {
    Next: '\u4E0B\u4E00\u6B65',
    Previous: '\u4E0A\u4E00\u6B65',
    Finish: '\u7ED3\u675F\u5BFC\u89C8'
  },
  Popconfirm: {
    cancelText: '\u53D6\u6D88',
    okText: '\u786E\u5B9A'
  },
  Transfer: {
    titles: ['', ''],
    searchPlaceholder: '\u8BF7\u8F93\u5165\u641C\u7D22\u5185\u5BB9',
    itemUnit: '\u9879',
    itemsUnit: '\u9879',
    remove: '\u5220\u9664',
    selectCurrent: '\u5168\u9009\u5F53\u9875',
    removeCurrent: '\u5220\u9664\u5F53\u9875',
    selectAll: '\u5168\u9009\u6240\u6709',
    deselectAll: '\u53D6\u6D88\u5168\u9009',
    removeAll: '\u5220\u9664\u5168\u90E8',
    selectInvert: '\u53CD\u9009\u5F53\u9875'
  },
  Upload: {
    uploading: '\u6587\u4EF6\u4E0A\u4F20\u4E2D',
    removeFile: '\u5220\u9664\u6587\u4EF6',
    uploadError: '\u4E0A\u4F20\u9519\u8BEF',
    previewFile: '\u9884\u89C8\u6587\u4EF6',
    downloadFile: '\u4E0B\u8F7D\u6587\u4EF6'
  },
  Empty: {
    description: '\u6682\u65E0\u6570\u636E'
  },
  Icon: {
    icon: '\u56FE\u6807'
  },
  Text: {
    edit: '\u7F16\u8F91',
    copy: '\u590D\u5236',
    copied: '\u590D\u5236\u6210\u529F',
    expand: '\u5C55\u5F00',
    collapse: '\u6536\u8D77'
  },
  Form: {
    optional: '\uFF08\u53EF\u9009\uFF09',
    defaultValidateMessages: {
      default: '\u5B57\u6BB5\u9A8C\u8BC1\u9519\u8BEF\${label}',
      required: '\u8BF7\u8F93\u5165\${label}',
      enum: '\${label}\u5FC5\u987B\u662F\u5176\u4E2D\u4E00\u4E2A[\${enum}]',
      whitespace: '\${label}\u4E0D\u80FD\u4E3A\u7A7A\u5B57\u7B26',
      date: {
        format: '\${label}\u65E5\u671F\u683C\u5F0F\u65E0\u6548',
        parse: '\${label}\u4E0D\u80FD\u8F6C\u6362\u4E3A\u65E5\u671F',
        invalid: '\${label}\u662F\u4E00\u4E2A\u65E0\u6548\u65E5\u671F'
      },
      types: {
        string: typeTemplate,
        method: typeTemplate,
        array: typeTemplate,
        object: typeTemplate,
        number: typeTemplate,
        date: typeTemplate,
        boolean: typeTemplate,
        integer: typeTemplate,
        float: typeTemplate,
        regexp: typeTemplate,
        email: typeTemplate,
        url: typeTemplate,
        hex: typeTemplate
      },
      string: {
        len: '\${label}\u987B\u4E3A\${len}\u4E2A\u5B57\u7B26',
        min: '\${label}\u6700\u5C11\${min}\u4E2A\u5B57\u7B26',
        max: '\${label}\u6700\u591A\${max}\u4E2A\u5B57\u7B26',
        range: '\${label}\u987B\u5728\${min}-\${max}\u5B57\u7B26\u4E4B\u95F4'
      },
      number: {
        len: '\${label}\u5FC5\u987B\u7B49\u4E8E\${len}',
        min: '\${label}\u6700\u5C0F\u503C\u4E3A\${min}',
        max: '\${label}\u6700\u5927\u503C\u4E3A\${max}',
        range: '\${label}\u987B\u5728\${min}-\${max}\u4E4B\u95F4'
      },
      array: {
        len: '\u987B\u4E3A\${len}\u4E2A\${label}',
        min: '\u6700\u5C11\${min}\u4E2A\${label}',
        max: '\u6700\u591A\${max}\u4E2A\${label}',
        range: '\${label}\u6570\u91CF\u987B\u5728\${min}-\${max}\u4E4B\u95F4'
      },
      pattern: {
        mismatch: '\${label}\u4E0E\u6A21\u5F0F\u4E0D\u5339\u914D\${pattern}'
      }
    }
  },
  Image: {
    preview: '\u9884\u89C8'
  },
  QRCode: {
    expired: '\u4E8C\u7EF4\u7801\u8FC7\u671F',
    refresh: '\u70B9\u51FB\u5237\u65B0',
    scanned: '\u5DF2\u626B\u63CF'
  },
  ColorPicker: {
    presetEmpty: '\u6682\u65E0',
    transparent: '\u65E0\u8272',
    singleColor: '\u5355\u8272',
    gradientColor: '\u6E10\u53D8\u8272'
  }
};
var _default = exports.Z = localeValues;

//# sourceURL=webpack:///./node_modules/antd/lib/locale/zh_CN.js?`)},15704:function(__unused_webpack_module,exports){"use strict";eval(`

Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports["default"] = void 0;
const locale = {
  placeholder: '\u8BF7\u9009\u62E9\u65F6\u95F4',
  rangePlaceholder: ['\u5F00\u59CB\u65F6\u95F4', '\u7ED3\u675F\u65F6\u95F4']
};
var _default = exports["default"] = locale;

//# sourceURL=webpack:///./node_modules/antd/lib/time-picker/locale/zh_CN.js?`)},27484:function(module){eval(`!function(t,e){ true?module.exports=e():0}(this,(function(){"use strict";var t=1e3,e=6e4,n=36e5,r="millisecond",i="second",s="minute",u="hour",a="day",o="week",c="month",f="quarter",h="year",d="date",l="Invalid Date",$=/^(\\d{4})[-/]?(\\d{1,2})?[-/]?(\\d{0,2})[Tt\\s]*(\\d{1,2})?:?(\\d{1,2})?:?(\\d{1,2})?[.:]?(\\d+)?$/,y=/\\[([^\\]]+)]|Y{1,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g,M={name:"en",weekdays:"Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"),months:"January_February_March_April_May_June_July_August_September_October_November_December".split("_"),ordinal:function(t){var e=["th","st","nd","rd"],n=t%100;return"["+t+(e[(n-20)%10]||e[n]||e[0])+"]"}},m=function(t,e,n){var r=String(t);return!r||r.length>=e?t:""+Array(e+1-r.length).join(n)+t},v={s:m,z:function(t){var e=-t.utcOffset(),n=Math.abs(e),r=Math.floor(n/60),i=n%60;return(e<=0?"+":"-")+m(r,2,"0")+":"+m(i,2,"0")},m:function t(e,n){if(e.date()<n.date())return-t(n,e);var r=12*(n.year()-e.year())+(n.month()-e.month()),i=e.clone().add(r,c),s=n-i<0,u=e.clone().add(r+(s?-1:1),c);return+(-(r+(n-i)/(s?i-u:u-i))||0)},a:function(t){return t<0?Math.ceil(t)||0:Math.floor(t)},p:function(t){return{M:c,y:h,w:o,d:a,D:d,h:u,m:s,s:i,ms:r,Q:f}[t]||String(t||"").toLowerCase().replace(/s$/,"")},u:function(t){return void 0===t}},g="en",D={};D[g]=M;var p="$isDayjsObject",S=function(t){return t instanceof _||!(!t||!t[p])},w=function t(e,n,r){var i;if(!e)return g;if("string"==typeof e){var s=e.toLowerCase();D[s]&&(i=s),n&&(D[s]=n,i=s);var u=e.split("-");if(!i&&u.length>1)return t(u[0])}else{var a=e.name;D[a]=e,i=a}return!r&&i&&(g=i),i||!r&&g},O=function(t,e){if(S(t))return t.clone();var n="object"==typeof e?e:{};return n.date=t,n.args=arguments,new _(n)},b=v;b.l=w,b.i=S,b.w=function(t,e){return O(t,{locale:e.$L,utc:e.$u,x:e.$x,$offset:e.$offset})};var _=function(){function M(t){this.$L=w(t.locale,null,!0),this.parse(t),this.$x=this.$x||t.x||{},this[p]=!0}var m=M.prototype;return m.parse=function(t){this.$d=function(t){var e=t.date,n=t.utc;if(null===e)return new Date(NaN);if(b.u(e))return new Date;if(e instanceof Date)return new Date(e);if("string"==typeof e&&!/Z$/i.test(e)){var r=e.match($);if(r){var i=r[2]-1||0,s=(r[7]||"0").substring(0,3);return n?new Date(Date.UTC(r[1],i,r[3]||1,r[4]||0,r[5]||0,r[6]||0,s)):new Date(r[1],i,r[3]||1,r[4]||0,r[5]||0,r[6]||0,s)}}return new Date(e)}(t),this.init()},m.init=function(){var t=this.$d;this.$y=t.getFullYear(),this.$M=t.getMonth(),this.$D=t.getDate(),this.$W=t.getDay(),this.$H=t.getHours(),this.$m=t.getMinutes(),this.$s=t.getSeconds(),this.$ms=t.getMilliseconds()},m.$utils=function(){return b},m.isValid=function(){return!(this.$d.toString()===l)},m.isSame=function(t,e){var n=O(t);return this.startOf(e)<=n&&n<=this.endOf(e)},m.isAfter=function(t,e){return O(t)<this.startOf(e)},m.isBefore=function(t,e){return this.endOf(e)<O(t)},m.$g=function(t,e,n){return b.u(t)?this[e]:this.set(n,t)},m.unix=function(){return Math.floor(this.valueOf()/1e3)},m.valueOf=function(){return this.$d.getTime()},m.startOf=function(t,e){var n=this,r=!!b.u(e)||e,f=b.p(t),l=function(t,e){var i=b.w(n.$u?Date.UTC(n.$y,e,t):new Date(n.$y,e,t),n);return r?i:i.endOf(a)},$=function(t,e){return b.w(n.toDate()[t].apply(n.toDate("s"),(r?[0,0,0,0]:[23,59,59,999]).slice(e)),n)},y=this.$W,M=this.$M,m=this.$D,v="set"+(this.$u?"UTC":"");switch(f){case h:return r?l(1,0):l(31,11);case c:return r?l(1,M):l(0,M+1);case o:var g=this.$locale().weekStart||0,D=(y<g?y+7:y)-g;return l(r?m-D:m+(6-D),M);case a:case d:return $(v+"Hours",0);case u:return $(v+"Minutes",1);case s:return $(v+"Seconds",2);case i:return $(v+"Milliseconds",3);default:return this.clone()}},m.endOf=function(t){return this.startOf(t,!1)},m.$set=function(t,e){var n,o=b.p(t),f="set"+(this.$u?"UTC":""),l=(n={},n[a]=f+"Date",n[d]=f+"Date",n[c]=f+"Month",n[h]=f+"FullYear",n[u]=f+"Hours",n[s]=f+"Minutes",n[i]=f+"Seconds",n[r]=f+"Milliseconds",n)[o],$=o===a?this.$D+(e-this.$W):e;if(o===c||o===h){var y=this.clone().set(d,1);y.$d[l]($),y.init(),this.$d=y.set(d,Math.min(this.$D,y.daysInMonth())).$d}else l&&this.$d[l]($);return this.init(),this},m.set=function(t,e){return this.clone().$set(t,e)},m.get=function(t){return this[b.p(t)]()},m.add=function(r,f){var d,l=this;r=Number(r);var $=b.p(f),y=function(t){var e=O(l);return b.w(e.date(e.date()+Math.round(t*r)),l)};if($===c)return this.set(c,this.$M+r);if($===h)return this.set(h,this.$y+r);if($===a)return y(1);if($===o)return y(7);var M=(d={},d[s]=e,d[u]=n,d[i]=t,d)[$]||1,m=this.$d.getTime()+r*M;return b.w(m,this)},m.subtract=function(t,e){return this.add(-1*t,e)},m.format=function(t){var e=this,n=this.$locale();if(!this.isValid())return n.invalidDate||l;var r=t||"YYYY-MM-DDTHH:mm:ssZ",i=b.z(this),s=this.$H,u=this.$m,a=this.$M,o=n.weekdays,c=n.months,f=n.meridiem,h=function(t,n,i,s){return t&&(t[n]||t(e,r))||i[n].slice(0,s)},d=function(t){return b.s(s%12||12,t,"0")},$=f||function(t,e,n){var r=t<12?"AM":"PM";return n?r.toLowerCase():r};return r.replace(y,(function(t,r){return r||function(t){switch(t){case"YY":return String(e.$y).slice(-2);case"YYYY":return b.s(e.$y,4,"0");case"M":return a+1;case"MM":return b.s(a+1,2,"0");case"MMM":return h(n.monthsShort,a,c,3);case"MMMM":return h(c,a);case"D":return e.$D;case"DD":return b.s(e.$D,2,"0");case"d":return String(e.$W);case"dd":return h(n.weekdaysMin,e.$W,o,2);case"ddd":return h(n.weekdaysShort,e.$W,o,3);case"dddd":return o[e.$W];case"H":return String(s);case"HH":return b.s(s,2,"0");case"h":return d(1);case"hh":return d(2);case"a":return $(s,u,!0);case"A":return $(s,u,!1);case"m":return String(u);case"mm":return b.s(u,2,"0");case"s":return String(e.$s);case"ss":return b.s(e.$s,2,"0");case"SSS":return b.s(e.$ms,3,"0");case"Z":return i}return null}(t)||i.replace(":","")}))},m.utcOffset=function(){return 15*-Math.round(this.$d.getTimezoneOffset()/15)},m.diff=function(r,d,l){var $,y=this,M=b.p(d),m=O(r),v=(m.utcOffset()-this.utcOffset())*e,g=this-m,D=function(){return b.m(y,m)};switch(M){case h:$=D()/12;break;case c:$=D();break;case f:$=D()/3;break;case o:$=(g-v)/6048e5;break;case a:$=(g-v)/864e5;break;case u:$=g/n;break;case s:$=g/e;break;case i:$=g/t;break;default:$=g}return l?$:b.a($)},m.daysInMonth=function(){return this.endOf(c).$D},m.$locale=function(){return D[this.$L]},m.locale=function(t,e){if(!t)return this.$L;var n=this.clone(),r=w(t,e,!0);return r&&(n.$L=r),n},m.clone=function(){return b.w(this.$d,this)},m.toDate=function(){return new Date(this.valueOf())},m.toJSON=function(){return this.isValid()?this.toISOString():null},m.toISOString=function(){return this.$d.toISOString()},m.toString=function(){return this.$d.toUTCString()},M}(),k=_.prototype;return O.prototype=k,[["$ms",r],["$s",i],["$m",s],["$H",u],["$W",a],["$M",c],["$y",h],["$D",d]].forEach((function(t){k[t[1]]=function(e){return this.$g(e,t[0],t[1])}})),O.extend=function(t,e){return t.$i||(t(e,_,O),t.$i=!0),O},O.locale=w,O.isDayjs=S,O.unix=function(t){return O(1e3*t)},O.en=D[g],O.Ls=D,O.p={},O}));

//# sourceURL=webpack:///./node_modules/dayjs/dayjs.min.js?`)},33852:function(module,__unused_webpack_exports,__webpack_require__){eval(`!function(e,_){ true?module.exports=_(__webpack_require__(27484)):0}(this,(function(e){"use strict";function _(e){return e&&"object"==typeof e&&"default"in e?e:{default:e}}var t=_(e),d={name:"zh-cn",weekdays:"\u661F\u671F\u65E5_\u661F\u671F\u4E00_\u661F\u671F\u4E8C_\u661F\u671F\u4E09_\u661F\u671F\u56DB_\u661F\u671F\u4E94_\u661F\u671F\u516D".split("_"),weekdaysShort:"\u5468\u65E5_\u5468\u4E00_\u5468\u4E8C_\u5468\u4E09_\u5468\u56DB_\u5468\u4E94_\u5468\u516D".split("_"),weekdaysMin:"\u65E5_\u4E00_\u4E8C_\u4E09_\u56DB_\u4E94_\u516D".split("_"),months:"\u4E00\u6708_\u4E8C\u6708_\u4E09\u6708_\u56DB\u6708_\u4E94\u6708_\u516D\u6708_\u4E03\u6708_\u516B\u6708_\u4E5D\u6708_\u5341\u6708_\u5341\u4E00\u6708_\u5341\u4E8C\u6708".split("_"),monthsShort:"1\u6708_2\u6708_3\u6708_4\u6708_5\u6708_6\u6708_7\u6708_8\u6708_9\u6708_10\u6708_11\u6708_12\u6708".split("_"),ordinal:function(e,_){return"W"===_?e+"\u5468":e+"\u65E5"},weekStart:1,yearStart:4,formats:{LT:"HH:mm",LTS:"HH:mm:ss",L:"YYYY/MM/DD",LL:"YYYY\u5E74M\u6708D\u65E5",LLL:"YYYY\u5E74M\u6708D\u65E5Ah\u70B9mm\u5206",LLLL:"YYYY\u5E74M\u6708D\u65E5ddddAh\u70B9mm\u5206",l:"YYYY/M/D",ll:"YYYY\u5E74M\u6708D\u65E5",lll:"YYYY\u5E74M\u6708D\u65E5 HH:mm",llll:"YYYY\u5E74M\u6708D\u65E5dddd HH:mm"},relativeTime:{future:"%s\u5185",past:"%s\u524D",s:"\u51E0\u79D2",m:"1 \u5206\u949F",mm:"%d \u5206\u949F",h:"1 \u5C0F\u65F6",hh:"%d \u5C0F\u65F6",d:"1 \u5929",dd:"%d \u5929",M:"1 \u4E2A\u6708",MM:"%d \u4E2A\u6708",y:"1 \u5E74",yy:"%d \u5E74"},meridiem:function(e,_){var t=100*e+_;return t<600?"\u51CC\u6668":t<900?"\u65E9\u4E0A":t<1100?"\u4E0A\u5348":t<1300?"\u4E2D\u5348":t<1800?"\u4E0B\u5348":"\u665A\u4E0A"}};return t.default.locale(d,null,!0),d}));

//# sourceURL=webpack:///./node_modules/dayjs/locale/zh-cn.js?`)},74219:function(__unused_webpack_module,exports){"use strict";eval(`

Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports["default"] = void 0;
var locale = {
  // Options
  items_per_page: '\u6761/\u9875',
  jump_to: '\u8DF3\u81F3',
  jump_to_confirm: '\u786E\u5B9A',
  page: '\u9875',
  // Pagination
  prev_page: '\u4E0A\u4E00\u9875',
  next_page: '\u4E0B\u4E00\u9875',
  prev_5: '\u5411\u524D 5 \u9875',
  next_5: '\u5411\u540E 5 \u9875',
  prev_3: '\u5411\u524D 3 \u9875',
  next_3: '\u5411\u540E 3 \u9875',
  page_size: '\u9875\u7801'
};
var _default = exports["default"] = locale;

//# sourceURL=webpack:///./node_modules/rc-pagination/lib/locale/zh_CN.js?`)},26114:function(__unused_webpack_module,exports){"use strict";eval(`

Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.commonLocale = void 0;
var commonLocale = exports.commonLocale = {
  yearFormat: 'YYYY',
  dayFormat: 'D',
  cellMeridiemFormat: 'A',
  monthBeforeYear: true
};

//# sourceURL=webpack:///./node_modules/rc-picker/lib/locale/common.js?`)},85369:function(__unused_webpack_module,exports,__webpack_require__){"use strict";eval(`

var _interopRequireDefault = (__webpack_require__(64836)["default"]);
Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports["default"] = void 0;
var _objectSpread2 = _interopRequireDefault(__webpack_require__(42122));
var _common = __webpack_require__(26114);
var locale = (0, _objectSpread2.default)((0, _objectSpread2.default)({}, _common.commonLocale), {}, {
  locale: 'zh_CN',
  today: '\u4ECA\u5929',
  now: '\u6B64\u523B',
  backToToday: '\u8FD4\u56DE\u4ECA\u5929',
  ok: '\u786E\u5B9A',
  timeSelect: '\u9009\u62E9\u65F6\u95F4',
  dateSelect: '\u9009\u62E9\u65E5\u671F',
  weekSelect: '\u9009\u62E9\u5468',
  clear: '\u6E05\u9664',
  week: '\u5468',
  month: '\u6708',
  year: '\u5E74',
  previousMonth: '\u4E0A\u4E2A\u6708 (\u7FFB\u9875\u4E0A\u952E)',
  nextMonth: '\u4E0B\u4E2A\u6708 (\u7FFB\u9875\u4E0B\u952E)',
  monthSelect: '\u9009\u62E9\u6708\u4EFD',
  yearSelect: '\u9009\u62E9\u5E74\u4EFD',
  decadeSelect: '\u9009\u62E9\u5E74\u4EE3',
  previousYear: '\u4E0A\u4E00\u5E74 (Control\u952E\u52A0\u5DE6\u65B9\u5411\u952E)',
  nextYear: '\u4E0B\u4E00\u5E74 (Control\u952E\u52A0\u53F3\u65B9\u5411\u952E)',
  previousDecade: '\u4E0A\u4E00\u5E74\u4EE3',
  nextDecade: '\u4E0B\u4E00\u5E74\u4EE3',
  previousCentury: '\u4E0A\u4E00\u4E16\u7EAA',
  nextCentury: '\u4E0B\u4E00\u4E16\u7EAA',
  yearFormat: 'YYYY\u5E74',
  cellDateFormat: 'D',
  monthBeforeYear: false
});
var _default = exports["default"] = locale;

//# sourceURL=webpack:///./node_modules/rc-picker/lib/locale/zh_CN.js?`)},76970:function(module,exports,__webpack_require__){eval(`var __WEBPACK_AMD_DEFINE_FACTORY__, __WEBPACK_AMD_DEFINE_ARRAY__, __WEBPACK_AMD_DEFINE_RESULT__;(function (global, factory) {
  if (true) {
    !(__WEBPACK_AMD_DEFINE_ARRAY__ = [exports, __webpack_require__(67294), __webpack_require__(85893)], __WEBPACK_AMD_DEFINE_FACTORY__ = (factory),
		__WEBPACK_AMD_DEFINE_RESULT__ = (typeof __WEBPACK_AMD_DEFINE_FACTORY__ === 'function' ?
		(__WEBPACK_AMD_DEFINE_FACTORY__.apply(exports, __WEBPACK_AMD_DEFINE_ARRAY__)) : __WEBPACK_AMD_DEFINE_FACTORY__),
		__WEBPACK_AMD_DEFINE_RESULT__ !== undefined && (module.exports = __WEBPACK_AMD_DEFINE_RESULT__));
  } else { var mod; }
})(typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : this, function (_exports, _react, _jsxRuntime) {
  "use strict";

  Object.defineProperty(_exports, "__esModule", {
    value: true
  });
  _exports["default"] = void 0;
  function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
  function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
  function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
  function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
  function _callSuper(t, o, e) { return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e)); }
  function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
  function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
  function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
  function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
  function _inherits(t, e) { if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && _setPrototypeOf(t, e); }
  function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
  function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
  function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
  function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
  function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
  function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
  var CLIENT_SIZE_KEYS = {
    x: 'clientWidth',
    y: 'clientHeight'
  };
  var CLIENT_START_KEYS = {
    x: 'clientTop',
    y: 'clientLeft'
  };
  var INNER_SIZE_KEYS = {
    x: 'innerWidth',
    y: 'innerHeight'
  };
  var OFFSET_SIZE_KEYS = {
    x: 'offsetWidth',
    y: 'offsetHeight'
  };
  var OFFSET_START_KEYS = {
    x: 'offsetLeft',
    y: 'offsetTop'
  };
  var OVERFLOW_KEYS = {
    x: 'overflowX',
    y: 'overflowY'
  };
  var SCROLL_SIZE_KEYS = {
    x: 'scrollWidth',
    y: 'scrollHeight'
  };
  var SCROLL_START_KEYS = {
    x: 'scrollLeft',
    y: 'scrollTop'
  };
  var SIZE_KEYS = {
    x: 'width',
    y: 'height'
  };
  var NOOP = function NOOP() {};

  // If a browser doesn't support the \`options\` argument to
  // add/removeEventListener, we need to check, otherwise we will
  // accidentally set \`capture\` with a truthy value.
  var PASSIVE = function () {
    if (typeof window === 'undefined') return false;
    var hasSupport = false;
    try {
      document.createElement('div').addEventListener('test', NOOP, {
        get passive() {
          hasSupport = true;
          return false;
        }
      });
    } catch (e) {
      // noop
    }
    return hasSupport;
  }() ? {
    passive: true
  } : false;
  var UNSTABLE_MESSAGE = 'ReactList failed to reach a stable state.';
  var MAX_SYNC_UPDATES = 40;
  var isEqualSubset = function isEqualSubset(a, b) {
    for (var key in b) if (a[key] !== b[key]) return false;
    return true;
  };
  var defaultScrollParentGetter = function defaultScrollParentGetter(component) {
    var axis = component.props.axis;
    var el = component.getEl();
    var overflowKey = OVERFLOW_KEYS[axis];
    while (el = el.parentElement) {
      switch (window.getComputedStyle(el)[overflowKey]) {
        case 'auto':
        case 'scroll':
        case 'overlay':
          return el;
      }
    }
    return window;
  };
  var defaultScrollParentViewportSizeGetter = function defaultScrollParentViewportSizeGetter(component) {
    var axis = component.props.axis;
    var scrollParent = component.scrollParent;
    return scrollParent === window ? window[INNER_SIZE_KEYS[axis]] : scrollParent[CLIENT_SIZE_KEYS[axis]];
  };
  var constrain = function constrain(props, state) {
    var length = props.length,
      minSize = props.minSize,
      type = props.type;
    var from = state.from,
      size = state.size,
      itemsPerRow = state.itemsPerRow;
    size = Math.max(size, minSize);
    var mod = size % itemsPerRow;
    if (mod) size += itemsPerRow - mod;
    if (size > length) size = length;
    from = type === 'simple' || !from ? 0 : Math.max(Math.min(from, length - size), 0);
    if (mod = from % itemsPerRow) {
      from -= mod;
      size += mod;
    }
    if (from === state.from && size === state.size) return state;
    return _objectSpread(_objectSpread({}, state), {}, {
      from: from,
      size: size
    });
  };
  var ReactList = _exports["default"] = /*#__PURE__*/function (_Component) {
    function ReactList(props) {
      var _this;
      _classCallCheck(this, ReactList);
      _this = _callSuper(this, ReactList, [props]);
      _this.state = constrain(props, {
        itemsPerRow: 1,
        from: props.initialIndex,
        size: 0
      });
      _this.cache = {};
      _this.cachedScrollPosition = null;
      _this.prevPrevState = {};
      _this.unstable = false;
      _this.updateCounter = 0;
      return _this;
    }
    _inherits(ReactList, _Component);
    return _createClass(ReactList, [{
      key: "componentDidMount",
      value: function componentDidMount() {
        this.updateFrameAndClearCache = this.updateFrameAndClearCache.bind(this);
        window.addEventListener('resize', this.updateFrameAndClearCache);
        this.updateFrame(this.scrollTo.bind(this, this.props.initialIndex));
      }
    }, {
      key: "componentDidUpdate",
      value: function componentDidUpdate(prevProps) {
        var _this2 = this;
        // Viewport scroll is no longer useful if axis changes
        if (this.props.axis !== prevProps.axis) this.clearSizeCache();

        // If the list has reached an unstable state, prevent an infinite loop.
        if (this.unstable) return;
        if (++this.updateCounter > MAX_SYNC_UPDATES) {
          this.unstable = true;
          return console.error(UNSTABLE_MESSAGE);
        }
        if (!this.updateCounterTimeoutId) {
          this.updateCounterTimeoutId = setTimeout(function () {
            _this2.updateCounter = 0;
            delete _this2.updateCounterTimeoutId;
          }, 0);
        }
        this.updateFrame();
      }
    }, {
      key: "maybeSetState",
      value: function maybeSetState(b, cb) {
        if (isEqualSubset(this.state, b)) return cb();
        this.setState(b, cb);
      }
    }, {
      key: "componentWillUnmount",
      value: function componentWillUnmount() {
        window.removeEventListener('resize', this.updateFrameAndClearCache);
        this.scrollParent.removeEventListener('scroll', this.updateFrameAndClearCache, PASSIVE);
        this.scrollParent.removeEventListener('mousewheel', NOOP, PASSIVE);
      }
    }, {
      key: "getOffset",
      value: function getOffset(el) {
        var axis = this.props.axis;
        var offset = el[CLIENT_START_KEYS[axis]] || 0;
        var offsetKey = OFFSET_START_KEYS[axis];
        do offset += el[offsetKey] || 0; while (el = el.offsetParent);
        return offset;
      }
    }, {
      key: "getEl",
      value: function getEl() {
        return this.el || this.items;
      }
    }, {
      key: "getScrollPosition",
      value: function getScrollPosition() {
        // Cache scroll position as this causes a forced synchronous layout.
        if (typeof this.cachedScrollPosition === 'number') {
          return this.cachedScrollPosition;
        }
        var scrollParent = this.scrollParent;
        var axis = this.props.axis;
        var scrollKey = SCROLL_START_KEYS[axis];
        var actual = scrollParent === window ?
        // Firefox always returns document.body[scrollKey] as 0 and Chrome/Safari
        // always return document.documentElement[scrollKey] as 0, so take
        // whichever has a value.
        document.body[scrollKey] || document.documentElement[scrollKey] : scrollParent[scrollKey];
        var max = this.getScrollSize() - this.props.scrollParentViewportSizeGetter(this);
        var scroll = Math.max(0, Math.min(actual, max));
        var el = this.getEl();
        this.cachedScrollPosition = this.getOffset(scrollParent) + scroll - this.getOffset(el);
        return this.cachedScrollPosition;
      }
    }, {
      key: "setScroll",
      value: function setScroll(offset) {
        var scrollParent = this.scrollParent;
        var axis = this.props.axis;
        offset += this.getOffset(this.getEl());
        if (scrollParent === window) return window.scrollTo(0, offset);
        offset -= this.getOffset(this.scrollParent);
        scrollParent[SCROLL_START_KEYS[axis]] = offset;
      }
    }, {
      key: "getScrollSize",
      value: function getScrollSize() {
        var scrollParent = this.scrollParent;
        var _document = document,
          body = _document.body,
          documentElement = _document.documentElement;
        var key = SCROLL_SIZE_KEYS[this.props.axis];
        return scrollParent === window ? Math.max(body[key], documentElement[key]) : scrollParent[key];
      }
    }, {
      key: "hasDeterminateSize",
      value: function hasDeterminateSize() {
        var _this$props = this.props,
          itemSizeGetter = _this$props.itemSizeGetter,
          type = _this$props.type;
        return type === 'uniform' || itemSizeGetter;
      }
    }, {
      key: "getStartAndEnd",
      value: function getStartAndEnd() {
        var threshold = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : this.props.threshold;
        var scroll = this.getScrollPosition();
        var start = Math.max(0, scroll - threshold);
        var end = scroll + this.props.scrollParentViewportSizeGetter(this) + threshold;
        if (this.hasDeterminateSize()) {
          end = Math.min(end, this.getSpaceBefore(this.props.length));
        }
        return {
          start: start,
          end: end
        };
      }
    }, {
      key: "getItemSizeAndItemsPerRow",
      value: function getItemSizeAndItemsPerRow() {
        var _this$props2 = this.props,
          axis = _this$props2.axis,
          useStaticSize = _this$props2.useStaticSize;
        var _this$state = this.state,
          itemSize = _this$state.itemSize,
          itemsPerRow = _this$state.itemsPerRow;
        if (useStaticSize && itemSize && itemsPerRow) {
          return {
            itemSize: itemSize,
            itemsPerRow: itemsPerRow
          };
        }
        var itemEls = this.items.children;
        if (!itemEls.length) return {};
        var firstEl = itemEls[0];

        // Firefox has a problem where it will return a *slightly* (less than
        // thousandths of a pixel) different size for the same element between
        // renders. This can cause an infinite render loop, so only change the
        // itemSize when it is significantly different.
        var firstElSize = firstEl[OFFSET_SIZE_KEYS[axis]];
        var delta = Math.abs(firstElSize - itemSize);
        if (isNaN(delta) || delta >= 1) itemSize = firstElSize;
        if (!itemSize) return {};
        var startKey = OFFSET_START_KEYS[axis];
        var firstStart = firstEl[startKey];
        itemsPerRow = 1;
        for (var item = itemEls[itemsPerRow]; item && item[startKey] === firstStart; item = itemEls[itemsPerRow]) {
          ++itemsPerRow;
        }
        return {
          itemSize: itemSize,
          itemsPerRow: itemsPerRow
        };
      }
    }, {
      key: "clearSizeCache",
      value: function clearSizeCache() {
        this.cachedScrollPosition = null;
      }

      // Called by 'scroll' and 'resize' events, clears scroll position cache.
    }, {
      key: "updateFrameAndClearCache",
      value: function updateFrameAndClearCache(cb) {
        this.clearSizeCache();
        return this.updateFrame(cb);
      }
    }, {
      key: "updateFrame",
      value: function updateFrame(cb) {
        this.updateScrollParent();
        if (typeof cb !== 'function') cb = NOOP;
        switch (this.props.type) {
          case 'simple':
            return this.updateSimpleFrame(cb);
          case 'variable':
            return this.updateVariableFrame(cb);
          case 'uniform':
            return this.updateUniformFrame(cb);
        }
      }
    }, {
      key: "updateScrollParent",
      value: function updateScrollParent() {
        var prev = this.scrollParent;
        this.scrollParent = this.props.scrollParentGetter(this);
        if (prev === this.scrollParent) return;
        if (prev) {
          prev.removeEventListener('scroll', this.updateFrameAndClearCache);
          prev.removeEventListener('mousewheel', NOOP);
        }
        // If we have a new parent, cached parent dimensions are no longer useful.
        this.clearSizeCache();
        this.scrollParent.addEventListener('scroll', this.updateFrameAndClearCache, PASSIVE);
        // You have to attach mousewheel listener to the scrollable element.
        // Just an empty listener. After that onscroll events will be fired synchronously.
        this.scrollParent.addEventListener('mousewheel', NOOP, PASSIVE);
      }
    }, {
      key: "updateSimpleFrame",
      value: function updateSimpleFrame(cb) {
        var _this$getStartAndEnd = this.getStartAndEnd(),
          end = _this$getStartAndEnd.end;
        var itemEls = this.items.children;
        var elEnd = 0;
        if (itemEls.length) {
          var axis = this.props.axis;
          var firstItemEl = itemEls[0];
          var lastItemEl = itemEls[itemEls.length - 1];
          elEnd = this.getOffset(lastItemEl) + lastItemEl[OFFSET_SIZE_KEYS[axis]] - this.getOffset(firstItemEl);
        }
        if (elEnd > end) return cb();
        var _this$props3 = this.props,
          pageSize = _this$props3.pageSize,
          length = _this$props3.length;
        var size = Math.min(this.state.size + pageSize, length);
        this.maybeSetState({
          size: size
        }, cb);
      }
    }, {
      key: "updateVariableFrame",
      value: function updateVariableFrame(cb) {
        if (!this.props.itemSizeGetter) this.cacheSizes();
        var _this$getStartAndEnd2 = this.getStartAndEnd(),
          start = _this$getStartAndEnd2.start,
          end = _this$getStartAndEnd2.end;
        var _this$props4 = this.props,
          length = _this$props4.length,
          pageSize = _this$props4.pageSize;
        var space = 0;
        var from = 0;
        var size = 0;
        var maxFrom = length - 1;
        while (from < maxFrom) {
          var itemSize = this.getSizeOfItem(from);
          if (itemSize == null || space + itemSize > start) break;
          space += itemSize;
          ++from;
        }
        var maxSize = length - from;
        while (size < maxSize && space < end) {
          var _itemSize = this.getSizeOfItem(from + size);
          if (_itemSize == null) {
            size = Math.min(size + pageSize, maxSize);
            break;
          }
          space += _itemSize;
          ++size;
        }
        this.maybeSetState(constrain(this.props, {
          from: from,
          itemsPerRow: 1,
          size: size
        }), cb);
      }
    }, {
      key: "updateUniformFrame",
      value: function updateUniformFrame(cb) {
        var _this$getItemSizeAndI = this.getItemSizeAndItemsPerRow(),
          itemSize = _this$getItemSizeAndI.itemSize,
          itemsPerRow = _this$getItemSizeAndI.itemsPerRow;
        if (!itemSize || !itemsPerRow) return cb();
        var _this$getStartAndEnd3 = this.getStartAndEnd(),
          start = _this$getStartAndEnd3.start,
          end = _this$getStartAndEnd3.end;
        var _constrain = constrain(this.props, {
            from: Math.floor(start / itemSize) * itemsPerRow,
            size: (Math.ceil((end - start) / itemSize) + 1) * itemsPerRow,
            itemsPerRow: itemsPerRow
          }),
          from = _constrain.from,
          size = _constrain.size;
        return this.maybeSetState({
          itemsPerRow: itemsPerRow,
          from: from,
          itemSize: itemSize,
          size: size
        }, cb);
      }
    }, {
      key: "getSpaceBefore",
      value: function getSpaceBefore(index) {
        var cache = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
        if (cache[index] != null) return cache[index];

        // Try the static itemSize.
        var _this$state2 = this.state,
          itemSize = _this$state2.itemSize,
          itemsPerRow = _this$state2.itemsPerRow;
        if (itemSize) {
          return cache[index] = Math.floor(index / itemsPerRow) * itemSize;
        }

        // Find the closest space to index there is a cached value for.
        var from = index;
        while (from > 0 && cache[--from] == null);

        // Finally, accumulate sizes of items from - index.
        var space = cache[from] || 0;
        for (var i = from; i < index; ++i) {
          cache[i] = space;
          var _itemSize2 = this.getSizeOfItem(i);
          if (_itemSize2 == null) break;
          space += _itemSize2;
        }
        return cache[index] = space;
      }
    }, {
      key: "cacheSizes",
      value: function cacheSizes() {
        var cache = this.cache;
        var from = this.state.from;
        var itemEls = this.items.children;
        var sizeKey = OFFSET_SIZE_KEYS[this.props.axis];
        for (var i = 0, l = itemEls.length; i < l; ++i) {
          cache[from + i] = itemEls[i][sizeKey];
        }
      }
    }, {
      key: "getSizeOfItem",
      value: function getSizeOfItem(index) {
        var cache = this.cache,
          items = this.items;
        var _this$props5 = this.props,
          axis = _this$props5.axis,
          itemSizeGetter = _this$props5.itemSizeGetter,
          itemSizeEstimator = _this$props5.itemSizeEstimator,
          type = _this$props5.type;
        var _this$state3 = this.state,
          from = _this$state3.from,
          itemSize = _this$state3.itemSize,
          size = _this$state3.size;

        // Try the static itemSize.
        if (itemSize) return itemSize;

        // Try the itemSizeGetter.
        if (itemSizeGetter) return itemSizeGetter(index);

        // Try the cache.
        if (index in cache) return cache[index];

        // Try the DOM.
        if (type === 'simple' && index >= from && index < from + size && items) {
          var itemEl = items.children[index - from];
          if (itemEl) return itemEl[OFFSET_SIZE_KEYS[axis]];
        }

        // Try the itemSizeEstimator.
        if (itemSizeEstimator) return itemSizeEstimator(index, cache);
      }
    }, {
      key: "scrollTo",
      value: function scrollTo(index) {
        if (index != null) this.setScroll(this.getSpaceBefore(index));
      }
    }, {
      key: "scrollAround",
      value: function scrollAround(index) {
        var current = this.getScrollPosition();
        var bottom = this.getSpaceBefore(index);
        var top = bottom - this.props.scrollParentViewportSizeGetter(this) + this.getSizeOfItem(index);
        var min = Math.min(top, bottom);
        var max = Math.max(top, bottom);
        if (current <= min) return this.setScroll(min);
        if (current > max) return this.setScroll(max);
      }
    }, {
      key: "getVisibleRange",
      value: function getVisibleRange() {
        var _this$state4 = this.state,
          from = _this$state4.from,
          size = _this$state4.size;
        var _this$getStartAndEnd4 = this.getStartAndEnd(0),
          start = _this$getStartAndEnd4.start,
          end = _this$getStartAndEnd4.end;
        var cache = {};
        var first, last;
        for (var i = from; i < from + size; ++i) {
          var itemStart = this.getSpaceBefore(i, cache);
          var itemEnd = itemStart + this.getSizeOfItem(i);
          if (first == null && itemEnd > start) first = i;
          if (first != null && itemStart < end) last = i;
        }
        return [first, last];
      }
    }, {
      key: "renderItems",
      value: function renderItems() {
        var _this3 = this;
        var _this$props6 = this.props,
          itemRenderer = _this$props6.itemRenderer,
          itemsRenderer = _this$props6.itemsRenderer;
        var _this$state5 = this.state,
          from = _this$state5.from,
          size = _this$state5.size;
        var items = [];
        for (var i = 0; i < size; ++i) items.push(itemRenderer(from + i, i));
        return itemsRenderer(items, function (c) {
          return _this3.items = c;
        });
      }
    }, {
      key: "render",
      value: function render() {
        var _this4 = this;
        var _this$props7 = this.props,
          axis = _this$props7.axis,
          length = _this$props7.length,
          type = _this$props7.type,
          useTranslate3d = _this$props7.useTranslate3d;
        var _this$state6 = this.state,
          from = _this$state6.from,
          itemsPerRow = _this$state6.itemsPerRow;
        var items = this.renderItems();
        if (type === 'simple') return items;
        var style = {
          position: 'relative'
        };
        var cache = {};
        var bottom = Math.ceil(length / itemsPerRow) * itemsPerRow;
        var size = this.getSpaceBefore(bottom, cache);
        if (size) {
          style[SIZE_KEYS[axis]] = size;
          if (axis === 'x') style.overflowX = 'hidden';
        }
        var offset = this.getSpaceBefore(from, cache);
        var x = axis === 'x' ? offset : 0;
        var y = axis === 'y' ? offset : 0;
        var transform = useTranslate3d ? "translate3d(".concat(x, "px, ").concat(y, "px, 0)") : "translate(".concat(x, "px, ").concat(y, "px)");
        var listStyle = {
          msTransform: transform,
          WebkitTransform: transform,
          transform: transform
        };
        return /*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
          style: style,
          ref: function ref(c) {
            return _this4.el = c;
          },
          children: /*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
            style: listStyle,
            children: items
          })
        });
      }
    }], [{
      key: "getDerivedStateFromProps",
      value: function getDerivedStateFromProps(props, state) {
        var newState = constrain(props, state);
        return newState === state ? null : newState;
      }
    }]);
  }(_react.Component);
  _defineProperty(ReactList, "displayName", 'ReactList');
  _defineProperty(ReactList, "defaultProps", {
    axis: 'y',
    itemRenderer: function itemRenderer(index, key) {
      return /*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
        children: index
      }, key);
    },
    itemsRenderer: function itemsRenderer(items, ref) {
      return /*#__PURE__*/(0, _jsxRuntime.jsx)("div", {
        ref: ref,
        children: items
      });
    },
    length: 0,
    minSize: 1,
    pageSize: 10,
    scrollParentGetter: defaultScrollParentGetter,
    scrollParentViewportSizeGetter: defaultScrollParentViewportSizeGetter,
    threshold: 100,
    type: 'simple',
    useStaticSize: false,
    useTranslate3d: false
  });
});


//# sourceURL=webpack:///./node_modules/react-list/react-list.js?`)},722:function(module){"use strict";eval(`module.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAPMAAADHCAYAAADMHWWEAAAACXBIWXMAABYlAAAWJQFJUiTwAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAA8+SURBVHgB7d1LbBzHmQfwr6qHQ84MZ/iQTI+tKA5tLhAsKOzJiRZZyEB08J6EzZF73OXdOeRkn9f3PWfvPG6gmw4yYieOQ+dEUAkSRJGMODJoxqJIDefR7O6qVDU5lkjO8NHd093z9f8HDCg+bEmj+U999SYCABYEAcClbG1t1boeLfte8Kp0nEUhaIE0LSitp82vay//rCDxtZDU1prapOixFv5jT5ceff97zceUMIQZ4AIe/nVrWSq6KRxaVkq/STHZcEspNrX217VX2lxaam5TTAgzwBC2BW4f0B2t9J2TLW7ShAiD/dFbb3znPkWEMAOc8HBra0G4tKK1vjnqEJ+i9TYJtRYl1AgzwJF+S2wCtUJZixBqhBmADvvEQqmfmnp3gXJF3NcerV2kT40wQ6HZ1rjjmZLa9Ispr0wrLR3588XrzfWzfgxhhsKyfWNy1Qdm+miRxoEQa299t7k29NsEUEDhIFdPfZi/svocZwQaYYbCGdsg9w0JtCSAArF95LEOsmVG2//81yen+vgIMxRK26XVsQ7yEanlqh2BP/Y1AiiIh3/b+rFp1m4TE3YqzVYa/c8RZiiEsJ/sq/8kTkyFYafV+p8izFAIdnkmh/L6JDs/3i+3EWZgL5xPZlReDxC2zggzsCd7QX5XdyVAaH3D9p0RZmBPk7hJzLW7dAdhBta++GJrkWNf+STt0DLCDKx5KrhBBWBL7RIBMCZI5DrMJcehUkmS1prcA5/iQJiBNenQgqZ4bODKkyXqdNyhPzNTr9JMY/ChJF9t7ZAfBMe+JoSg5sIcVSbL336t03Xp6292w2BHgTIbmJNVimludpquzjbCAA79Xcz3wlZ2wGOQq/ONY0G2qpXJMOBRIczAmib9KsUwUS5RvVYxpbBDs/VpSoINuP1/DmIDPuwN4DwIM7AWnlcdw2tXX7SUjZnqma3zRdk+cpzvD4MwA2um/N2niOq1qbBF7nNMkOdm6xTXeQNdfqAoCoQZmFMdisCWunMzp4M7awa6piYnKA47wLX7fHDBsNvqkO8HFAVGs4E3rTdNbXzpM77s6HXXNaPXAwawy+UJ6rnesa+5vk+t9uD3jUCdbml3dlukzddnZ6bD0j0M+N4+PXsevVeAMANrquQ8EsHlp3rsNNRZU1Fxf96ywbUPWwWcnLq6rPC6GwJgbLpE65RzcYNsaak3EWZgrdlstrUQm8Sc1GodYQb+JEW+jG0saL1tr7FBmIG9pe80P7L3JBNXWoZvVggzFIJyaI04Mq2yDghhhuKwrTPLvrNQ314qhzBDcZTpf+Mu78wXff/lK18RZiiMpWZzWyvFo9y25bUnj/1dEGYolH9689pdHejczz2fxVYX2pfvn7yzGWGGwhGSxuMK1wFskH0S7w+6fB1hhkIJz9Ae0wP++kH+/veajwd9H2GGQtGdYDyP3TV9ZPLFe8OCbGGjxSXt7nYXHWd8y7TxIk0pebBdr9e3KSFOyflh1DO2siK0uFudEmt2aepZP4cwX1C73btjXgQrQogaQUps6Cao0+ndDwJvLW6obYmtXT0+R++a1lg68ueL15sXGrBDmX0B+/sde5fPKoKcDdOQ3pay9OHL15dG4tPyRX4s66Wf4Vy4mUKrTcn3LhpkCy3zOVqt1oIQcoUgY2JhenrO3hkVeZ5YKro9rMA+3A8s7itJv33ru80H9mZFYd5E0rxwzv4ZhFZ3pyvO3Wbz2qUXt8Q/nYy5dru7ap4m1hePjQvTzWlPT1civbHaVr3t6lNvBELrzUDp9XrVuT+oTxre69wNbgvp/DjuSZ+DHL6J6EfCkXcrE/TgvH7xWdAynw+DXTlhuzmtll6o10WkvnPY8gmqHWuF33jtwVn/jV01RofVwNofv9hadFRww5Fi2UxWL0YNtw2v1vKBcGjzMMCvJbLEFC3zOUzL/D+U8ytOikSpydWoYbatrOPRYtwWsM+29vsH5s1e0oLwgleFcGpaqOP9eqW3lX0TKTv7vk+PZ6doO4nfexC0zFAYR61sYtNcR6F8QDmB0WwAJhBmACYQZgAmEGYAJhBmACYwmj1iQRCYx3gt7B+lchkvuVHBMztCu639U3cSFZ10BF1p1MmJeAcxDIcye0S6BwcI8gDKVCn2pkNIHsI8IlGv5SyCYMz2E48LhBmACYQZgAmEGYAJhBmACYQZgAmEGYAJhBmACYQZgAmEGYAJhBmACYQZgAmEGYAJhBmACYQZgAmEGYAJhBmACYQZgAmEGYAJhBmACYQZgAmEGYAJhBmACYQZgAmEGYAJhBmACYQZgAmEGYAJhBmACYQZgAmEGYAJhBmACYQZgAmEeUQcgad2GDwzo4HndUQmyyWCwcp4bkYCz+qIOI5Dc/Ua7XddCoKA4FCtMkm1aoUgeQjzCE1OlsMHQBpQZgMwgTADMIEwAzCBMAMwgTADMIEwAzCBMAMwgTADMIEwAzCBMAMwgTADMIEwAzCBMAMwgV1TZ/j0042FTs99szo1RVHYrY/P213yPJ/gcFtopTJJ1Rg7yf706OEd8+H/CE5BmIewQfal/DAIdI0isEF+utsipTXBIeX75LV80kqH+5qj8Hz/zse/3th+59/+5S7BMSizh/Ck/MB8WKCI3AMfQR6i23MpFkeufrz+x0WCYxDmAT75bGNVEOHFkmfK+8BWTwTfQphP+PizjTua5B2KCWeADZfQGWALviPfv7exEakbxBHC/JL19Q3TGstVSkD/DDApBMELVdNXbtSqlAhNb1Y6zgpBCM3HEVuy9VTYT06MPf9rwTxwoN8hKQWJhI8g1qQxIHYEYTbu3duo2ZFrijHgdRbbSsMImQGxTz/9w6Mf/eifH1CBocw2Kg2ypRoGU8ZYIIPCD4gVPsy/XN9YSWLAC7JlJgHD6qrIA2KFDvOvPvv9D4WSGEDhY6HSke9RQRU2zLYk00L9lIAV00Lf/OVvNgr5Bl3IMPcHvLQmzFEyZEbMVz76zcZtKphChrkyG5ZiGPBirCTsCHexBsQKF+ZwwEvRTQLWijggVqh5ZrtUk1Ie8LIbLrBo5JCQgirpXqRnB8TeNx8TXQyUV4UJsy25AtOXSnMjU7vTpVanR/BCq9OhK416agtpzD/3jU8+e7B661+X2e+BLkSZ3d+bnOaA14FpkRHk01SgwwMb0nS05JP9WoJChDnu3uQoXN8jGMwLFKWuAHug2Yc5q73JZazHHsrJaicZ8z3QrMOc1N7kKOyOqRICfYowQZ6tJ7QF8vJY74FmOwBm9yb3VDJ7k6O6OtegbtdFyX1ESkm1qclsd5G92APNbkCMZZhHsTc5KnsaZYWiHV4Ho8F1DzS7MnvUe5OBicM90MvECLswY28yXBS3PdCswoy9yXAZ3JZ8sukzb21t1b5+1kl8qWa351GgLr8c0w72TJRKaS9fzD27vNUPAvIiDgo2zEi4n+zy2AVHShYDYmzCvG/eZaerFUqa0gH13KgvHjdcvlivVgsfars+fbfVsTdSUBxTI3keNVpmOJ9dvrjXapOKcSXLuMNVPenAgX4pabU74XrtIkKQ04Ewp6jVSXeDQR50ui6CnBKEOUW2v6h1BpsMMuR6WP2WFoQ5ZQcFu6sZd1OnB2FOWVCwkhMldnoQ5pQVrMqGFCHMKfMKtIOqqKP3WUGYU2ZXQBVlEKzj4tikNCHMKdOmD1mEs8HsQpGei5HsNCHMGbBzr5znnPsrviBdWM6ZkbZpnW0rnfnJGwmz3Yi91j5GsTOAMGfIttDd3gGVJ0rmMUEZHXOXCF+Zstr8XRDi7CDMGbOts3vghQ+AONBnBmACYQZgAmEGYAJhBmACYQZgAmEGYAJhBmACYQZgAmEGYAJhBmACYQZgAmEGYAJhBmACYQZgAmEGYAJhBmACYQZgAmEGYAJhBmACYQZgAmEGYAJhBmACYQZgYuzD/OWXX1ba7YO3X6nMvEsAEZRLpaVu17vVbrdfpzE2lofg93q9t8yHpSCgJa3tw96qqHGgP0Qj5HwQBD8hcqjddneEoIfmtbW5u7v9l+vXr4/NpWBjcyPKiwCLd7TWlZPfDwJV+mZ37w0CuKTyxERrrjG9Peh7QuhNE/LNWq38O8q5XLdmtoS+erX5tlLBDd+npcOv4i4jSI/W4gaRumFa7H+3Lbbn9e7NzMzsUA7lMsw2xK+88sot2wqb8qdCABkz1eC86dL9wHEmf9DpuJ/nMdS5C3Or5S5LST/xfT2PVhjySCkdhtp13Y+3t8v3rl8XuehX52o025Qy/2H6KP9t3wUJICWlkhPpCk7P0+/Mzx/8bG9vLxev19yE2ZQuKybE71BEjiN9QeGwNsClmKkplyKyDY/jlH/2zTeda5SxXIR5f99715YuFFMpxj8KFFfJcQ4oFlGpVJz/oozlIsxCqNhBtmqVqWcEcAl2WspWdRSTbaFNub1EGcpFmJPqI0+Wy92JkjM2k/yQvUatmtiIdKlUmaMM5STM9JASMjM9vS2liP1OC/xVpyafJdEq9/l+9y+UoVyEWSm6Rwmx/zgz9doWAg1nsUGuJ9gqm87i51nPO+cizDMzUw+DQK1RQsqlCXe+0Xhi+0ME8BIz9aka07WtJINsK8tnz7Z/QRnL1drsvb3eUqkkVpKcZz7wvcme6037vj8ZKDVBUEiOdFzz5t6tVcotIWRiU5hKqU8ajer/Uw7kbqOFnYAvlWq3tPYjzzkDjJptjW330FaVlBO53TVlQ+04U+8KQTcG7ZICyEIeQ9yX+y2Qh0vlJpbMwNYt82nmq2ygeIQQ3SCgz02j8iCPIe4bm/3Mlg22EFO3pNR2ch7BhpGxATat8GYQ6N89f/73J+NwSMFYhfll/RZbSvm2mYa6hlIcEvBEKfEw7y3wMGMb5pPsSLhpsU1rLZYRbrigo/AGXz1//nRznI4IGoRNmE/qdDrXPI+uCeG8buYWzUfKdN0sZMuUzTt28Epr9ZUJ8JNxKZ0vg22YB7EBV8qxhx68bg8CNAG3rTf63owc9nX1jvnVE87BHaRQYR7m5ZALIc2vVQWlen7ZwJoPXRtYM0C1Y8tkImkC7O7k9XyuNCDM5zgs12XF9sfNi2jKPGXzdoWabdXN5/MIfPIOS2IdhtXM6XaFUM+U0t2JCXry9OnTnSK0slEgzDHZwwevXLkybwPvOKJiSrv5fujNx4pt5Y+CXynqcUj9ltQG1FQ+YVBfDqnjOF0pgx3P87pFblnj+geUvjCdu9zCsQAAAABJRU5ErkJggg==";

//# sourceURL=webpack:///./src/assets/images/empty.png?`)},38416:function(module,__unused_webpack_exports,__webpack_require__){eval(`var toPropertyKey = __webpack_require__(64062);
function _defineProperty(e, r, t) {
  return (r = toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
    value: t,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[r] = t, e;
}
module.exports = _defineProperty, module.exports.__esModule = true, module.exports["default"] = module.exports;

//# sourceURL=webpack:///./node_modules/@babel/runtime/helpers/defineProperty.js?`)},64836:function(module){eval(`function _interopRequireDefault(e) {
  return e && e.__esModule ? e : {
    "default": e
  };
}
module.exports = _interopRequireDefault, module.exports.__esModule = true, module.exports["default"] = module.exports;

//# sourceURL=webpack:///./node_modules/@babel/runtime/helpers/interopRequireDefault.js?`)},42122:function(module,__unused_webpack_exports,__webpack_require__){eval(`var defineProperty = __webpack_require__(38416);
function ownKeys(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r && (o = o.filter(function (r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), t.push.apply(t, o);
  }
  return t;
}
function _objectSpread2(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = null != arguments[r] ? arguments[r] : {};
    r % 2 ? ownKeys(Object(t), !0).forEach(function (r) {
      defineProperty(e, r, t[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
    });
  }
  return e;
}
module.exports = _objectSpread2, module.exports.__esModule = true, module.exports["default"] = module.exports;

//# sourceURL=webpack:///./node_modules/@babel/runtime/helpers/objectSpread2.js?`)},95036:function(module,__unused_webpack_exports,__webpack_require__){eval(`var _typeof = (__webpack_require__(18698)["default"]);
function toPrimitive(t, r) {
  if ("object" != _typeof(t) || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (void 0 !== e) {
    var i = e.call(t, r || "default");
    if ("object" != _typeof(i)) return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === r ? String : Number)(t);
}
module.exports = toPrimitive, module.exports.__esModule = true, module.exports["default"] = module.exports;

//# sourceURL=webpack:///./node_modules/@babel/runtime/helpers/toPrimitive.js?`)},64062:function(module,__unused_webpack_exports,__webpack_require__){eval(`var _typeof = (__webpack_require__(18698)["default"]);
var toPrimitive = __webpack_require__(95036);
function toPropertyKey(t) {
  var i = toPrimitive(t, "string");
  return "symbol" == _typeof(i) ? i : i + "";
}
module.exports = toPropertyKey, module.exports.__esModule = true, module.exports["default"] = module.exports;

//# sourceURL=webpack:///./node_modules/@babel/runtime/helpers/toPropertyKey.js?`)},12444:function(module){eval(`function _classCallCheck(instance, Constructor) {
  if (!(instance instanceof Constructor)) {
    throw new TypeError("Cannot call a class as a function");
  }
}
module.exports = _classCallCheck, module.exports.__esModule = true, module.exports["default"] = module.exports;

//# sourceURL=webpack:///./node_modules/@umijs/babel-preset-umi/node_modules/@babel/runtime/helpers/classCallCheck.js?`)},72004:function(module,__unused_webpack_exports,__webpack_require__){eval(`var toPropertyKey = __webpack_require__(51883);
function _defineProperties(target, props) {
  for (var i = 0; i < props.length; i++) {
    var descriptor = props[i];
    descriptor.enumerable = descriptor.enumerable || false;
    descriptor.configurable = true;
    if ("value" in descriptor) descriptor.writable = true;
    Object.defineProperty(target, toPropertyKey(descriptor.key), descriptor);
  }
}
function _createClass(Constructor, protoProps, staticProps) {
  if (protoProps) _defineProperties(Constructor.prototype, protoProps);
  if (staticProps) _defineProperties(Constructor, staticProps);
  Object.defineProperty(Constructor, "prototype", {
    writable: false
  });
  return Constructor;
}
module.exports = _createClass, module.exports.__esModule = true, module.exports["default"] = module.exports;

//# sourceURL=webpack:///./node_modules/@umijs/babel-preset-umi/node_modules/@babel/runtime/helpers/createClass.js?`)}}]);

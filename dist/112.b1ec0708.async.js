"use strict";(self.webpackChunk=self.webpackChunk||[]).push([[112],{61112:function(__unused_webpack_module,__webpack_exports__,__webpack_require__){eval(`// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": function() { return /* binding */ components_SearchHead; }
});

// EXTERNAL MODULE: ./node_modules/@umijs/babel-preset-umi/node_modules/@babel/runtime/helpers/objectSpread2.js
var objectSpread2 = __webpack_require__(97857);
var objectSpread2_default = /*#__PURE__*/__webpack_require__.n(objectSpread2);
// EXTERNAL MODULE: ./node_modules/@umijs/babel-preset-umi/node_modules/@babel/runtime/helpers/slicedToArray.js
var slicedToArray = __webpack_require__(5574);
var slicedToArray_default = /*#__PURE__*/__webpack_require__.n(slicedToArray);
// EXTERNAL MODULE: ./node_modules/react/index.js
var react = __webpack_require__(67294);
// EXTERNAL MODULE: ./node_modules/antd/es/form/index.js + 23 modules
var es_form = __webpack_require__(23323);
// EXTERNAL MODULE: ./node_modules/antd/es/button/index.js + 25 modules
var es_button = __webpack_require__(77683);
;// CONCATENATED MODULE: ./src/components/SearchHead/index.less?modules
// extracted by mini-css-extract-plugin
/* harmony default export */ var SearchHeadmodules = ({"searchWrapper":"searchWrapper___sxLFd","searchBox":"searchBox___zagn9","left":"left___swaoY","middle":"middle___PjLcr","expand":"expand___ToJV_","right":"right___AV5f1"});
// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(85893);
;// CONCATENATED MODULE: ./src/components/SearchHead/index.tsx







var SearchHead = function SearchHead(_ref) {
  var form = _ref.form,
    onFinish = _ref.onFinish,
    setParams = _ref.setParams,
    arrFormItem = _ref.arrFormItem,
    style = _ref.style,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className,
    onReset = _ref.onReset,
    _ref$isReset = _ref.isReset,
    isReset = _ref$isReset === void 0 ? true : _ref$isReset;
  var _useState = (0,react.useState)(false),
    _useState2 = slicedToArray_default()(_useState, 2),
    isExpand = _useState2[0],
    setIsExpand = _useState2[1];
  var _useState3 = (0,react.useState)(4),
    _useState4 = slicedToArray_default()(_useState3, 2),
    num = _useState4[0],
    setNum = _useState4[1];
  var searchWrapperRef = (0,react.useRef)(null);
  var calcNum = (0,react.useCallback)(function (width) {
    if (width < 800) return 1;
    if (width < 1280) return 2;
    if (width < 1615) return 3;
    return 4;
  }, []);
  var handleResize = (0,react.useCallback)(function () {
    var _searchWrapperRef$cur;
    var width = ((_searchWrapperRef$cur = searchWrapperRef.current) === null || _searchWrapperRef$cur === void 0 ? void 0 : _searchWrapperRef$cur.clientWidth) || 0;
    var next = calcNum(width);
    setNum(function (prev) {
      return prev === next ? prev : next;
    });
  }, [calcNum]);
  (0,react.useEffect)(function () {
    handleResize();
    window.addEventListener('resize', handleResize);
    return function () {
      return window.removeEventListener('resize', handleResize);
    };
  }, [handleResize]);
  var handleReset = (0,react.useCallback)(function () {
    form.resetFields();
    setParams({});
    onReset === null || onReset === void 0 || onReset();
  }, [form, setParams, onReset]);
  return /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
    ref: searchWrapperRef,
    className: "".concat(SearchHeadmodules.searchWrapper, " ").concat(className),
    style: style,
    children: /*#__PURE__*/(0,jsx_runtime.jsx)(es_form/* default */.Z, {
      form: form,
      layout: "inline",
      colon: false,
      onFinish: onFinish,
      labelAlign: "left",
      children: /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
        className: SearchHeadmodules.searchBox,
        children: [/*#__PURE__*/(0,jsx_runtime.jsx)("div", {
          className: SearchHeadmodules.left,
          style: {
            height: isExpand ? 'auto' : '52px'
          },
          children: arrFormItem === null || arrFormItem === void 0 ? void 0 : arrFormItem.map(function (item) {
            return /*#__PURE__*/(0,jsx_runtime.jsx)(es_form/* default */.Z.Item, {
              className: SearchHeadmodules.formItem,
              style: objectSpread2_default()(objectSpread2_default()({}, item.style || {}), {}, {
                width: "calc(100% / ".concat(num, ")")
              }),
              name: item.name,
              label: item.label,
              children: item.element
            }, item.name);
          })
        }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
          style: {
            alignItems: isExpand ? 'flex-end' : 'flex-start'
          },
          className: SearchHeadmodules.middle,
          children: arrFormItem && arrFormItem.length > num ? /*#__PURE__*/(0,jsx_runtime.jsxs)("a", {
            onClick: function onClick() {
              return setIsExpand(function (v) {
                return !v;
              });
            },
            className: SearchHeadmodules.expand,
            children: [isExpand ? '\u6536\u8D77' : '\u5C55\u5F00', ' ', /*#__PURE__*/(0,jsx_runtime.jsx)("i", {
              style: {
                fontSize: '20px'
              },
              className: "iconfont ".concat(!isExpand ? 'icon-fangxiang_danjiantou_xia' : 'icon-fangxiang_danjiantou_shang')
            })]
          }) : null
        }), /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
          className: SearchHeadmodules.right,
          children: [isReset ? /*#__PURE__*/(0,jsx_runtime.jsx)(es_button/* default */.ZP, {
            onClick: handleReset,
            children: "\\u91CD\\u7F6E"
          }) : null, /*#__PURE__*/(0,jsx_runtime.jsx)(es_button/* default */.ZP, {
            style: {
              marginLeft: 8
            },
            type: "primary",
            htmlType: "submit",
            children: "\\u67E5\\u8BE2"
          })]
        })]
      })
    })
  });
};
/* harmony default export */ var components_SearchHead = (SearchHead);

//# sourceURL=webpack:///./src/components/SearchHead/index.tsx_+_1_modules?`)}}]);

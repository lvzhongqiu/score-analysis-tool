"use strict";(self.webpackChunk=self.webpackChunk||[]).push([[488],{24488:function(__unused_webpack_module,__webpack_exports__,__webpack_require__){eval(`// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": function() { return /* binding */ Title; }
});

// EXTERNAL MODULE: ./node_modules/@umijs/babel-preset-umi/node_modules/@babel/runtime/helpers/objectSpread2.js
var objectSpread2 = __webpack_require__(97857);
var objectSpread2_default = /*#__PURE__*/__webpack_require__.n(objectSpread2);
// EXTERNAL MODULE: ./node_modules/@umijs/babel-preset-umi/node_modules/@babel/runtime/helpers/objectWithoutProperties.js
var objectWithoutProperties = __webpack_require__(13769);
var objectWithoutProperties_default = /*#__PURE__*/__webpack_require__.n(objectWithoutProperties);
// EXTERNAL MODULE: ./node_modules/classnames/index.js
var classnames = __webpack_require__(93967);
var classnames_default = /*#__PURE__*/__webpack_require__.n(classnames);
;// CONCATENATED MODULE: ./src/components/Title/index.less?modules
// extracted by mini-css-extract-plugin
/* harmony default export */ var Titlemodules = ({"commonTitle":"commonTitle___L2Tzu","spot":"spot___QHvVd","titleBox":"titleBox___kp7RA"});
// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(85893);
;// CONCATENATED MODULE: ./src/components/Title/index.tsx


var _excluded = ["title", "className", "extra", "isShowSpot"];





function Title(_ref) {
  var title = _ref.title,
    className = _ref.className,
    extra = _ref.extra,
    _ref$isShowSpot = _ref.isShowSpot,
    isShowSpot = _ref$isShowSpot === void 0 ? true : _ref$isShowSpot,
    rest = objectWithoutProperties_default()(_ref, _excluded);
  return /*#__PURE__*/(0,jsx_runtime.jsxs)("div", objectSpread2_default()(objectSpread2_default()({
    className: Titlemodules.titleBox
  }, rest), {}, {
    children: [/*#__PURE__*/(0,jsx_runtime.jsxs)("h3", {
      className: classnames_default()(Titlemodules.commonTitle, className),
      children: [isShowSpot ? /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
        className: Titlemodules.spot
      }) : null, /*#__PURE__*/(0,jsx_runtime.jsx)(jsx_runtime.Fragment, {
        children: title
      })]
    }), extra || null]
  }));
}

//# sourceURL=webpack:///./src/components/Title/index.tsx_+_1_modules?`)}}]);

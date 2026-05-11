"use strict";(self.webpackChunk=self.webpackChunk||[]).push([[343],{64343:function(__unused_webpack_module,__webpack_exports__,__webpack_require__){eval(`// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": function() { return /* binding */ SvgIcon; }
});

// EXTERNAL MODULE: ./node_modules/@umijs/babel-preset-umi/node_modules/@babel/runtime/helpers/objectSpread2.js
var objectSpread2 = __webpack_require__(97857);
var objectSpread2_default = /*#__PURE__*/__webpack_require__.n(objectSpread2);
// EXTERNAL MODULE: ./node_modules/@umijs/babel-preset-umi/node_modules/@babel/runtime/helpers/objectWithoutProperties.js
var objectWithoutProperties = __webpack_require__(13769);
var objectWithoutProperties_default = /*#__PURE__*/__webpack_require__.n(objectWithoutProperties);
// EXTERNAL MODULE: ./src/.umi-production/exports.ts + 23 modules
var _umi_production_exports = __webpack_require__(91566);
;// CONCATENATED MODULE: ./src/components/SvgIcon/index.less?modules
// extracted by mini-css-extract-plugin
/* harmony default export */ var SvgIconmodules = ({"svgIcon":"svgIcon___Mbpaw"});
// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(85893);
;// CONCATENATED MODULE: ./src/components/SvgIcon/index.tsx


var _excluded = ["iconName", "size", "className"];



function SvgIcon(_ref) {
  var iconName = _ref.iconName,
    _ref$size = _ref.size,
    size = _ref$size === void 0 ? 20 : _ref$size,
    className = _ref.className,
    rest = objectWithoutProperties_default()(_ref, _excluded);
  return /*#__PURE__*/(0,jsx_runtime.jsx)(_umi_production_exports.Icon, objectSpread2_default()({
    className: [SvgIconmodules.svgIcon, className].join(' '),
    icon: "local:".concat(iconName),
    width: "".concat(size, "px"),
    height: "".concat(size, "px")
  }, rest));
}

//# sourceURL=webpack:///./src/components/SvgIcon/index.tsx_+_1_modules?`)}}]);

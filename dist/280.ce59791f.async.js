"use strict";(self.webpackChunk=self.webpackChunk||[]).push([[280],{81280:function(__unused_webpack_module,__webpack_exports__,__webpack_require__){eval(`__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Users_lvzhongqiu_Desktop_myself_grade_node_modules_umijs_babel_preset_umi_node_modules_babel_runtime_helpers_objectSpread2_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(97857);
/* harmony import */ var _Users_lvzhongqiu_Desktop_myself_grade_node_modules_umijs_babel_preset_umi_node_modules_babel_runtime_helpers_objectSpread2_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_Users_lvzhongqiu_Desktop_myself_grade_node_modules_umijs_babel_preset_umi_node_modules_babel_runtime_helpers_objectSpread2_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(85893);


var createTypeStyle = function createTypeStyle(type) {
  switch (type) {
    case 'small':
      return {
        fontSize: 14
      };
    case 'large':
      return {
        fontSize: 28
      };
    case 'default':
    default:
      return {
        fontSize: 20
      };
  }
};
var CustomIcon = function CustomIcon(props) {
  var _props$iconName = props.iconName,
    iconName = _props$iconName === void 0 ? '' : _props$iconName,
    _props$style = props.style,
    style = _props$style === void 0 ? {} : _props$style,
    _props$type = props.type,
    type = _props$type === void 0 ? '' : _props$type,
    className = props.className;
  var defaultStyle = JSON.stringify(style) === '{}' ? {
    fontSize: 20
  } : style;
  var typeStyle = type && createTypeStyle(type);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("i", {
    className: "iconfont ".concat(iconName, " ").concat(className),
    style: _Users_lvzhongqiu_Desktop_myself_grade_node_modules_umijs_babel_preset_umi_node_modules_babel_runtime_helpers_objectSpread2_js__WEBPACK_IMPORTED_MODULE_0___default()(_Users_lvzhongqiu_Desktop_myself_grade_node_modules_umijs_babel_preset_umi_node_modules_babel_runtime_helpers_objectSpread2_js__WEBPACK_IMPORTED_MODULE_0___default()({}, defaultStyle), typeStyle)
  });
};
/* harmony default export */ __webpack_exports__["default"] = (CustomIcon);

//# sourceURL=webpack:///./src/components/CustomIcon/index.tsx?`)}}]);

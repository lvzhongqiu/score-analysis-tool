"use strict";(self.webpackChunk=self.webpackChunk||[]).push([[426],{54715:function(__unused_webpack_module,__webpack_exports__,__webpack_require__){eval(`// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": function() { return /* binding */ components_NewAlert; }
});

// EXTERNAL MODULE: ./node_modules/@umijs/babel-preset-umi/node_modules/@babel/runtime/helpers/objectSpread2.js
var objectSpread2 = __webpack_require__(97857);
var objectSpread2_default = /*#__PURE__*/__webpack_require__.n(objectSpread2);
// EXTERNAL MODULE: ./node_modules/react/index.js
var react = __webpack_require__(67294);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons/es/icons/InfoCircleFilled.js + 1 modules
var InfoCircleFilled = __webpack_require__(78860);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons/es/icons/ExclamationCircleFilled.js + 1 modules
var ExclamationCircleFilled = __webpack_require__(21640);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons/es/icons/CheckCircleFilled.js + 1 modules
var CheckCircleFilled = __webpack_require__(89739);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons/es/icons/CloseCircleFilled.js + 1 modules
var CloseCircleFilled = __webpack_require__(4340);
;// CONCATENATED MODULE: ./src/components/NewAlert/index.less?modules
// extracted by mini-css-extract-plugin
/* harmony default export */ var NewAlertmodules = ({"alert":"alert___Fp2C4","icon":"icon___ZcNRj","content":"content___gWAD6","info":"info___RwQp2","success":"success___wMxXO","warning":"warning___VbjyF","error":"error___kTMpk"});
// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(85893);
;// CONCATENATED MODULE: ./src/components/NewAlert/index.tsx






var defaultIconSize = 20;
var typeToDefaultIcon = function typeToDefaultIcon(type, size) {
  var style = {
    fontSize: "".concat(size, "px"),
    lineHeight: '1'
  };
  switch (type) {
    case 'info':
      return /*#__PURE__*/(0,jsx_runtime.jsx)(InfoCircleFilled/* default */.Z, {
        style: objectSpread2_default()(objectSpread2_default()({}, style), {}, {
          color: '#0052D9'
        })
      });
    case 'warning':
      return /*#__PURE__*/(0,jsx_runtime.jsx)(ExclamationCircleFilled/* default */.Z, {
        style: objectSpread2_default()(objectSpread2_default()({}, style), {}, {
          color: '#FAAD14'
        })
      });
    case 'success':
      return /*#__PURE__*/(0,jsx_runtime.jsx)(CheckCircleFilled/* default */.Z, {
        style: objectSpread2_default()(objectSpread2_default()({}, style), {}, {
          color: '#00A870'
        })
      });
    case 'error':
    default:
      return /*#__PURE__*/(0,jsx_runtime.jsx)(CloseCircleFilled/* default */.Z, {
        style: objectSpread2_default()(objectSpread2_default()({}, style), {}, {
          color: '#E34D59'
        })
      });
  }
};
var NewAlert = function NewAlert(_ref) {
  var text = _ref.text,
    _ref$type = _ref.type,
    type = _ref$type === void 0 ? 'info' : _ref$type,
    _ref$noWrap = _ref.noWrap,
    noWrap = _ref$noWrap === void 0 ? false : _ref$noWrap,
    style = _ref.style,
    className = _ref.className,
    icon = _ref.icon,
    _ref$iconSize = _ref.iconSize,
    iconSize = _ref$iconSize === void 0 ? defaultIconSize : _ref$iconSize;
  var iconNode = icon !== null && icon !== void 0 ? icon : typeToDefaultIcon(type, iconSize);
  var live = type === 'error' || type === 'warning' ? 'assertive' : 'polite';
  return /*#__PURE__*/(0,jsx_runtime.jsxs)("div", {
    className: [NewAlertmodules.alert, NewAlertmodules[type], className || ''].join(' ').trim(),
    style: style,
    role: "alert",
    "aria-live": live,
    children: [/*#__PURE__*/(0,jsx_runtime.jsx)("span", {
      className: NewAlertmodules.icon,
      "aria-hidden": true,
      children: iconNode
    }), /*#__PURE__*/(0,jsx_runtime.jsx)("div", {
      className: NewAlertmodules.content,
      style: {
        whiteSpace: noWrap ? 'nowrap' : 'normal'
      },
      children: text
    })]
  });
};
/* harmony default export */ var components_NewAlert = (/*#__PURE__*/react.memo(NewAlert));

//# sourceURL=webpack:///./src/components/NewAlert/index.tsx_+_1_modules?`)}}]);

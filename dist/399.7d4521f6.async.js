"use strict";(self.webpackChunk=self.webpackChunk||[]).push([[399],{42564:function(__unused_webpack_module,__webpack_exports__,__webpack_require__){eval(`// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": function() { return /* binding */ components_NewTag; }
});

// EXTERNAL MODULE: ./node_modules/antd/es/tag/index.js + 5 modules
var tag = __webpack_require__(66309);
;// CONCATENATED MODULE: ./src/components/NewTag/index.less?modules
// extracted by mini-css-extract-plugin
/* harmony default export */ var NewTagmodules = ({"tag":"tag___zSUxN","green":"green___Qwx8O","blue":"blue___onhqk","red":"red___V0xvk","gray":"gray___CQJAf","yellow":"yellow___Vyf9f","purple":"purple___jItwt","tealblue":"tealblue___QH_qu","primary":"primary___bOaDB","isDot":"isDot___C8e30"});
// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(85893);
;// CONCATENATED MODULE: ./src/components/NewTag/index.tsx



var NewTag = function NewTag(_ref) {
  var content = _ref.content,
    color = _ref.color,
    style = _ref.style,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? '' : _ref$className,
    _ref$isDot = _ref.isDot,
    isDot = _ref$isDot === void 0 ? false : _ref$isDot;
  if (!content) {
    return /*#__PURE__*/(0,jsx_runtime.jsx)("span", {
      children: "-"
    });
  }
  var classNames = [NewTagmodules.tag, isDot && NewTagmodules.isDot, color && NewTagmodules[color], className].filter(Boolean).join(' ');
  return /*#__PURE__*/(0,jsx_runtime.jsx)(tag/* default */.Z, {
    className: classNames,
    style: style,
    children: content
  });
};
/* harmony default export */ var components_NewTag = (NewTag);

//# sourceURL=webpack:///./src/components/NewTag/index.tsx_+_1_modules?`)},98787:function(__unused_webpack_module,__webpack_exports__,__webpack_require__){eval(`/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   o2: function() { return /* binding */ isPresetColor; },
/* harmony export */   yT: function() { return /* binding */ isPresetStatusColor; }
/* harmony export */ });
/* unused harmony export PresetStatusColorTypes */
/* harmony import */ var _babel_runtime_helpers_esm_toConsumableArray__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(74902);
/* harmony import */ var _theme_interface__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(8796);


const inverseColors = _theme_interface__WEBPACK_IMPORTED_MODULE_0__/* .PresetColors */ .i.map(color => \`\${color}-inverse\`);
const PresetStatusColorTypes = ['success', 'processing', 'error', 'default', 'warning'];
/**
 * determine if the color keyword belongs to the \`Ant Design\` {@link PresetColors}.
 * @param color color to be judged
 * @param includeInverse whether to include reversed colors
 */
function isPresetColor(color) {
  let includeInverse = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : true;
  if (includeInverse) {
    return [].concat((0,_babel_runtime_helpers_esm_toConsumableArray__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .Z)(inverseColors), (0,_babel_runtime_helpers_esm_toConsumableArray__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .Z)(_theme_interface__WEBPACK_IMPORTED_MODULE_0__/* .PresetColors */ .i)).includes(color);
  }
  return _theme_interface__WEBPACK_IMPORTED_MODULE_0__/* .PresetColors */ .i.includes(color);
}
function isPresetStatusColor(color) {
  return PresetStatusColorTypes.includes(color);
}

//# sourceURL=webpack:///./node_modules/antd/es/_util/colors.js?`)},98719:function(__unused_webpack_module,__webpack_exports__,__webpack_require__){eval(`/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Z: function() { return /* binding */ genPresetColor; }
/* harmony export */ });
/* harmony import */ var _interface__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(8796);

function genPresetColor(token, genCss) {
  return _interface__WEBPACK_IMPORTED_MODULE_0__/* .PresetColors */ .i.reduce((prev, colorKey) => {
    const lightColor = token[\`\${colorKey}1\`];
    const lightBorderColor = token[\`\${colorKey}3\`];
    const darkColor = token[\`\${colorKey}6\`];
    const textColor = token[\`\${colorKey}7\`];
    return Object.assign(Object.assign({}, prev), genCss(colorKey, {
      lightColor,
      lightBorderColor,
      darkColor,
      textColor
    }));
  }, {});
}

//# sourceURL=webpack:///./node_modules/antd/es/theme/util/genPresetColor.js?`)}}]);

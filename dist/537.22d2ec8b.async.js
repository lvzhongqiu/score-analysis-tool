"use strict";(self.webpackChunk=self.webpackChunk||[]).push([[537],{97537:function(__unused_webpack_module,__webpack_exports__,__webpack_require__){eval(`__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _ant_design_icons__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(21640);
/* harmony import */ var antd__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(44651);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(67294);
/* harmony import */ var umi__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(91566);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(85893);






var Prompt = function Prompt(_ref) {
  var _ref$when = _ref.when,
    when = _ref$when === void 0 ? false : _ref$when,
    children = _ref.children;
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(function () {
    var unBlock = umi__WEBPACK_IMPORTED_MODULE_1__.history.block(function (_ref2) {
      var retry = _ref2.retry;
      if (when) {
        unBlock();
        retry();
        return;
      }
      antd__WEBPACK_IMPORTED_MODULE_3__/* ["default"] */ .Z.confirm({
        icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_ant_design_icons__WEBPACK_IMPORTED_MODULE_4__/* ["default"] */ .Z, {
          style: {
            fontSize: '20px',
            color: '#FAAD14',
            marginTop: '2px',
            marginRight: '8px'
          }
        }),
        className: 'confirmModal',
        title: '\u786E\u8BA4\u8981\u79BB\u5F00\u5F53\u524D\u6B63\u5728\u7F16\u8F91\u7684\u9875\u9762\u5417\uFF1F',
        content: '\u79BB\u5F00\u540E\uFF0C\u7F16\u8F91\u7684\u5185\u5BB9\u5C06\u4E22\u5931\u3002',
        okText: '\u786E\u8BA4\u79BB\u5F00',
        cancelText: '\u7EE7\u7EED\u7F16\u8F91',
        onOk: function onOk() {
          unBlock();
          retry();
        }
      });
    });
    return function () {
      unBlock === null || unBlock === void 0 || unBlock();
    };
  }, [when]);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.Fragment, {
    children: children
  });
};
/* harmony default export */ __webpack_exports__["default"] = (Prompt);

//# sourceURL=webpack:///./src/components/Prompt/index.tsx?`)}}]);

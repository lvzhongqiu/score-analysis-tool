## web模板

### 技术栈

- react 18
- umi4
- antd 5.x
- node 16 及以上

### 项目架构

```
├── config [配置文件]
│   ├── config.ts [umi 配置文件]
│   ├── other-config.ts [其他配置]
│   ├── proxy.ts [代理配置]
│   ├── routes.ts [菜单路由]
│   ├── theme.ts [antd 主题颜色配置]
├── public [静态资源]
│   ├── tinymce [tinymce]
├── src [主入口]
│   ├── assets [静态资源]
│   ├── business [业务组件]
│   ├── components [公共组件]
│   ├── hooks [自定义 hook]
│   ├── iconfont [iconfont图标]
|   ├── icons [本地svg图标]
│   ├── layouts [全局布局，默认会在所有路由下生效]
│   ├── models [数据管理]
│   ├── pages [页面路由]
|        └── Example [示例]
|        └── Login [登录]
|        └── Register [注册]
│   ├── services [api 服务]
│   └── utils [工具包]
│       └── crypto.ts [加密解密方法]
│       └── dictionary.ts [字典]
│       └── enums.ts [枚举]
│       ├── pro-form.js [pro-form表单渲染函数]
│       ├── regular.ts [正则]
│       ├── request.tsx [请求相关配置]
│       └── utils.ts [工具方法]
│   ├── favicon.ico [页签图标]
│   ├── global.less [全局样式]
│   ├── loading.tsx [全局加载组件]
│   ├── overrides.less [antd 样式覆盖]
│   ├── types.ts [ts 类型定义]
```

### 注意

1、引入第三方 script

由于新版本移除了 document.ejs, 因此当需要引入第三方 js 时，需要在 config.js 中进行配置 headScripts 相关内容。

同理，配置 <body> 中额外的 script 标签，使用 script

import { defineConfig } from 'umi';
import CompressionWebpackPlugin from 'compression-webpack-plugin';
import fs from 'fs';
import path from 'path';
import proxy from './proxy';
import routes from './routes';
import { Titles } from './system';

const prodGzipList = ['js', 'css'];

// 获取icons目录下所有svg文件名
const getIcons = () => {
  const iconsDir = path.join(__dirname, '../src/icons');
  if (!fs.existsSync(iconsDir)) return [];

  try {
    return fs
      .readdirSync(iconsDir)
      .filter((file) => file.endsWith('.svg'))
      .map((file) => {
        const fileName = path.basename(file, '.svg');
        return `local:${fileName}`;
      });
  } catch (error) {
    console.error('Error reading icons directory:', error);
    return [];
  }
};

// 更多配置请参照 - https://umijs.org/docs/api/config
export default defineConfig({
  title: Titles.title,
  hash: true,
  // base: '/',
  outputPath: '',
  routes,
  codeSplitting: {
    jsStrategy: 'granularChunks',
  },
  proxy,
  dva: {},
  devtool: 'eval',
  // devtool: process.env.NODE_ENV === 'development' ? 'eval' : false,
  plugins: ['@umijs/plugins/dist/dva', '@umijs/plugins/dist/tailwindcss'],
  npmClient: 'yarn',
  esbuildMinifyIIFE: true,
  autoprefixer: { flexbox: 'no-2009' },
  /** 不展示 / 不使用站点标签图标：关闭自动 favicon，并用透明占位避免浏览器请求默认 umi 图标 */
  favicons: [],
  links: [
    {
      rel: 'icon',
      type: 'image/png',
      href: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
    },
  ],
  headScripts: [
    '/tinymce/tinymce.min.js',
    '/tinymce/langs/zh-Hans.js',
    '/tinymce/plugins/indent2em/plugin.min.js',
  ],
  icons: {
    include: getIcons(),
  },
  chainWebpack: (config) => {
    if (process.env.NODE_ENV === 'production') {
      // 生产模式开启
      config.plugin('compression-webpack-plugin').use(
        new CompressionWebpackPlugin({
          // filename: 文件名称，这里我们不设置，让它保持和未压缩的文件同一个名称
          algorithm: 'gzip', // 指定生成gzip格式
          test: new RegExp(`\\.(${prodGzipList.join('|')})$`), // 匹配哪些格式文件需要压缩
          threshold: 10240, // 对超过10k的数据进行压缩
          minRatio: 0.6, // 压缩比例，值为0 ~ 1
        }),
      );
    }
  },
  tailwindcss: {},
});

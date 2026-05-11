/* eslint-disable react/prop-types */
import { Editor } from '@tinymce/tinymce-react';
import { useCallback, useEffect, useState } from 'react';
import 'tinymce/icons/default';
import 'tinymce/models/dom';
import 'tinymce/plugins/accordion';
import 'tinymce/plugins/advlist';
import 'tinymce/plugins/anchor';
import 'tinymce/plugins/autolink';
import 'tinymce/plugins/autoresize';
import 'tinymce/plugins/autosave';
import 'tinymce/plugins/charmap';
import 'tinymce/plugins/code';
import 'tinymce/plugins/codesample';
import 'tinymce/plugins/directionality';
import 'tinymce/plugins/fullscreen';
import 'tinymce/plugins/image';
import 'tinymce/plugins/insertdatetime';
import 'tinymce/plugins/link';
import 'tinymce/plugins/lists';
import 'tinymce/plugins/media';
import 'tinymce/plugins/nonbreaking';
import 'tinymce/plugins/preview';
import 'tinymce/plugins/searchreplace';
import 'tinymce/plugins/table';
import 'tinymce/plugins/template';
import 'tinymce/plugins/visualblocks';
import 'tinymce/plugins/visualchars';
import 'tinymce/plugins/wordcount';
import 'tinymce/skins/ui/oxide/skin.min.css';
import 'tinymce/themes/silver/theme';
import 'tinymce/themes/silver/theme.min.js';
import './index.less';

// 转换后的CSS样式

const TinyMce = (props) => {
  const { value, onChange, ...ret } = props;
  const [tinymceHtml, setTinymceHtml] = useState(value || '');
  const [sideClass, setSideClass] = useState('');

  // 处理布局样式
  useEffect(() => {
    const handleStorageChange = () => {
      const layoutSetting = localStorage.getItem('layout-setting');
      const sideTheme = layoutSetting ? JSON.parse(layoutSetting).sideTheme : null;
      setSideClass(sideTheme === 'top' ? 'topTiny' : '');
    };

    handleStorageChange();
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // 同步props.bindHtml到本地状态
  useEffect(() => {
    setTinymceHtml(value || '');
  }, [value]);

  // 自定义插件
  const initCustomPlugin = useCallback(() => {
    if (typeof window === 'undefined' || !window.tinymce) return;

    window.tinymce.PluginManager.add('indent2em', (editor) => {
      const pluginName = '首行缩进';
      const global$1 = window.tinymce.util.Tools.resolve('tinymce.util.Tools');
      const indent2em_val = editor.getParam('indent2em_val', '2em');

      const doAct = () => {
        const { dom } = editor;
        const blocks = editor.selection.getSelectedBlocks();
        let act = '';
        global$1.each(blocks, (block) => {
          if (act === '') {
            act = dom.getStyle(block, 'text-indent') === indent2em_val ? 'remove' : 'add';
          }
          if (act === 'add') {
            dom.setStyle(block, 'text-indent', indent2em_val);
          } else {
            const style = dom.getAttrib(block, 'style');
            const reg = new RegExp(`text-indent:[\\s]*${indent2em_val};`, 'ig');
            dom.setAttrib(block, 'style', style.replace(reg, ''));
          }
        });
      };

      if (!editor.ui.registry.getAll().icons.indent2em) {
        editor.ui.registry.addIcon(
          'indent2em',
          '<svg viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg" width="20" height="20"><path d="M170.666667 563.2v-102.4H887.466667v102.4zM170.666667 836.266667v-102.4H887.466667v102.4zM512 290.133333v-102.4H887.466667v102.4zM238.933333 341.333333V136.533333l204.8 102.4z" fill="#2c2c2c" p-id="5210"></path></svg>',
        );
      }

      editor.ui.registry.addToggleButton('indent2em', {
        icon: 'indent2em',
        tooltip: pluginName,
        onAction: doAct,
        onSetup: (buttonApi) => {
          return editor.selection.selectorChangedWithUnbind(
            '*[style*="text-indent"],*[data-mce-style*="text-indent"]',
            buttonApi.setActive,
          ).unbind;
        },
      });

      editor.addCommand('indent2em', doAct);
    });
  }, []);

  // 初始化配置
  const init = {
    base_url: '/',
    language_url: '/tinymce/langs/zh-Hans.js',
    skin_url: '/tinymce/skins/ui/oxide',
    content_css: [
      '/tinymce/skins/ui/oxide/content.min.css',
      '/tinymce/skins/ui/oxide/content.css',
      '/tinymce/skins/content/default/content.css',
      '/tinymce/skins/content/default/content.min.css',
    ],
    language: 'zh-Hans',
    min_height: 400,
    height: 600,
    statusbar: false,
    object_resizing: false,
    image_description: false,
    image_dimensions: true,
    plugins:
      'link lists image code table wordcount media preview advlist codesample fullscreen searchreplace autolink directionality visualblocks visualchars template charmap nonbreaking insertdatetime autosave autoresize anchor indent2em',
    font_size_formats: '8px 10px 12px 14px 16px 18px 24px 36px 48px 128px',
    font_family_formats:
      '微软雅黑=Microsoft YaHei,Helvetica Neue,PingFang SC,sans-serif;苹果苹方=PingFang SC,Microsoft YaHei,sans-serif;宋体=simsun,serif',
    toolbar: [
      'undo redo restoredraft removeformat | fontfamily fontsize styles | image forecolor backcolor indent2em outdent indent alignleft aligncenter alignright alignjustify lineheight numlist bullist | preview',
      'bold italic underline blockquote strikethrough codesample link searchreplace subscript superscript anchor charmap code insertdatetime wordcount | table tabledelete tableprops tablerowprops tablecellprops tableinsertrowbefore tableinsertrowafter tabledeleterow tableinsertcolbefore tableinsertcolafter tabledeletecol ',
    ],
    branding: false,
    menubar: false,
    paste_data_images: true,
    toolbar_sticky: false,
    images_upload_handler: (blobInfo) =>
      new Promise((resolve) => {
        const formData = new FormData();
        const file = blobInfo.blob();
        formData.append('file', file, file.name);

        // uploadFile(formData).then((res) => {
        //   if (res.status) {
        //     resolve(res.data);
        //   }
        // });
      }),
    ...ret,
  };

  // 初始化自定义插件
  useEffect(() => {
    initCustomPlugin();
  }, [initCustomPlugin]);

  return (
    <div className={`tinymce ${sideClass}`}>
      <Editor
        id="tinymce"
        value={tinymceHtml}
        onEditorChange={(content) => {
          setTinymceHtml(content);
          onChange?.(content);
        }}
        init={init}
      />
    </div>
  );
};

export default TinyMce;

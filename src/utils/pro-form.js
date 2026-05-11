import {
  ProFormCaptcha,
  ProFormDependency,
  ProFormRadio,
  ProFormSelect,
  ProFormText,
  ProFormTextArea,
  ProFormUploadButton,
} from '@ant-design/pro-form';

// 将类型判断逻辑抽离为一个单独的函数
const renderSwitch = (type, props) => {
  switch (type) {
    case 'input':
      return <ProFormText {...props} />;
    case 'select':
      return <ProFormSelect {...props} />;
    case 'radio':
      return <ProFormRadio.Group {...props} />;
    case 'upload':
      return <ProFormUploadButton {...props} />;
    case 'captcha':
      return <ProFormCaptcha {...props} />;
    case 'password':
      return <ProFormText.Password {...props} />;
    case 'textarea':
      return <ProFormTextArea {...props} />;
    default:
      return <ProFormText {...props} />;
  }
};

// 渲染不同类型的表单项
export const renderFormItem = (item) => {
  const { type, condition, ...rest } = item;
  if (condition) {
    return (
      <ProFormDependency key={item.name} name={[[condition.dependedField]]}>
        {({ [condition.dependedField]: dependedFieldValue }) => {
          return condition.dependedValue === dependedFieldValue && renderSwitch(type, rest);
        }}
      </ProFormDependency>
    );
  }

  // 否则，按照类型正常渲染表单项
  return renderSwitch(type, rest);
};



const createTypeStyle = (type: 'small' | 'large' | 'default') => {
  switch (type) {
    case 'small':
      return { fontSize: 14 };
    case 'large':
      return { fontSize: 28 };
    case 'default':
    default:
      return { fontSize: 20 };
  }
};
const CustomIcon = (props: {
  iconName: string;
  type?: 'small' | 'large' | 'default';
  style?: any;
  className?: any;
}) => {
  const { iconName = '', style = {}, type = '', className } = props;
  const defaultStyle = JSON.stringify(style) === '{}' ? { fontSize: 20 } : style;
  const typeStyle = type && createTypeStyle(type);
  return (
    <i className={`iconfont ${iconName} ${className}`} style={{ ...defaultStyle, ...typeStyle }} />
  );
};

export default CustomIcon;

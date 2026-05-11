import { CSSProperties, ReactNode } from 'react';
import { Tag } from 'antd';
import styles from './index.less';

type ColorType =
  | 'green'
  | 'blue'
  | 'red'
  | 'gray'
  | 'yellow'
  | 'purple'
  | 'tealblue'
  | 'primary'
  | undefined;

interface NewTagProps {
  content?: ReactNode;
  color: ColorType;
  style?: CSSProperties;
  className?: string;
  isDot?: boolean;
}

const NewTag = ({ content, color, style, className = '', isDot = false }: NewTagProps) => {
  if (!content) {
    return <span>-</span>;
  }

  const classNames = [styles.tag, isDot && styles.isDot, color && styles[color], className]
    .filter(Boolean)
    .join(' ');

  return (
    <Tag className={classNames} style={style}>
      {content}
    </Tag>
  );
};

export default NewTag;

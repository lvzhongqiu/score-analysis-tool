import React from 'react';
import {
  CheckCircleFilled,
  CloseCircleFilled,
  ExclamationCircleFilled,
  InfoCircleFilled,
} from '@ant-design/icons';
import styles from './index.less';

export type AlertType = 'info' | 'warning' | 'success' | 'error';

export interface NewAlertProps {
  text: React.ReactNode;
  type?: AlertType;
  noWrap?: boolean;
  style?: React.CSSProperties;
  className?: string;
  icon?: React.ReactNode; // 自定义图标覆盖默认图标
  iconSize?: number;
}

const defaultIconSize = 20;

const typeToDefaultIcon = (type: AlertType, size: number) => {
  const style: React.CSSProperties = { fontSize: `${size}px`, lineHeight: '1' };
  switch (type) {
    case 'info':
      return <InfoCircleFilled style={{ ...style, color: '#0052D9' }} />;
    case 'warning':
      return <ExclamationCircleFilled style={{ ...style, color: '#FAAD14' }} />;
    case 'success':
      return <CheckCircleFilled style={{ ...style, color: '#00A870' }} />;
    case 'error':
    default:
      return <CloseCircleFilled style={{ ...style, color: '#E34D59' }} />;
  }
};

const NewAlert: React.FC<NewAlertProps> = ({
  text,
  type = 'info',
  noWrap = false,
  style,
  className,
  icon,
  iconSize = defaultIconSize,
}) => {
  const iconNode = icon ?? typeToDefaultIcon(type, iconSize);

  const live = type === 'error' || type === 'warning' ? 'assertive' : 'polite';

  return (
    <div
      className={[styles.alert, styles[type], className || ''].join(' ').trim()}
      style={style}
      role="alert"
      aria-live={live}
    >
      <span className={styles.icon} aria-hidden>
        {iconNode}
      </span>
      <div className={styles.content} style={{ whiteSpace: noWrap ? 'nowrap' : 'normal' }}>
        {text}
      </div>
    </div>
  );
};

export default React.memo(NewAlert);

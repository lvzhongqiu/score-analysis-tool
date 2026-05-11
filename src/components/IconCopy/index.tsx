import { CopyOutlined } from '@ant-design/icons';
import { Tooltip } from 'antd';
import React, { CSSProperties } from 'react';
import { CopyToClipboard } from 'react-copy-to-clipboard';
import NewMessage from '../NewMessage';

export default function IconCopy(props: {
  copyText: string;
  toastText?: string;
  style?: CSSProperties;
  icon?: React.ReactNode;
  iconStyle?: CSSProperties;
  tipStr?: string;
  [x: string]: any;
}) {
  const {
    copyText = '',
    toastText = '',
    style = {},
    icon,
    iconStyle = {},
    tipStr = '复制',
    ...restProps
  } = props;
  return (
    <CopyToClipboard
      text={copyText}
      onCopy={() => NewMessage.success(`${toastText ? `${toastText}` : ''}复制成功！`)}
    >
      <Tooltip title={tipStr} placement="top">
        <span style={{ cursor: 'pointer', ...style }} {...restProps}>
          {icon || <CopyOutlined style={{ fontSize: 18, color: '#0052D9', ...iconStyle }} />}
        </span>
      </Tooltip>
    </CopyToClipboard>
  );
}

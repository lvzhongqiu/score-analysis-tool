import { ExclamationCircleFilled } from '@ant-design/icons';
import { Modal } from 'antd';
import { ReactElement, useEffect } from 'react';
import { history } from 'umi';

const Prompt = ({ when = false, children }: { when?: boolean; children: ReactElement }) => {
  useEffect(() => {
    const unBlock = history.block(({ retry }) => {
      if (when) {
        unBlock();
        retry();
        return;
      }
      Modal.confirm({
        icon: (
          <ExclamationCircleFilled
            style={{
              fontSize: '20px',
              color: '#FAAD14',
              marginTop: '2px',
              marginRight: '8px',
            }}
          />
        ),
        className: 'confirmModal',
        title: '确认要离开当前正在编辑的页面吗？',
        content: '离开后，编辑的内容将丢失。',
        okText: '确认离开',
        cancelText: '继续编辑',
        onOk: () => {
          unBlock();
          retry();
        },
      });
    });
    return () => {
      unBlock?.();
    };
  }, [when]);
  return <>{children}</>;
};

export default Prompt;

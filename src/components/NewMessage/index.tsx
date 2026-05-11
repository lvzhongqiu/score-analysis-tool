import { message } from 'antd';
import {
  CheckCircleFilled,
  CloseCircleFilled,
  ExclamationCircleFilled,
  InfoCircleFilled,
} from '@ant-design/icons';

type MessageLevel = 'success' | 'error' | 'info' | 'warning';

const iconConfig: Record<MessageLevel, { Icon: React.ComponentType<any>; color: string }> = {
  success: { Icon: CheckCircleFilled, color: '#00A870' },
  error: { Icon: CloseCircleFilled, color: '#E34D59' },
  info: { Icon: InfoCircleFilled, color: '#0052D9' },
  warning: { Icon: ExclamationCircleFilled, color: '#FAAD14' },
};

const iconStyle = {
  fontSize: '20px',
  marginRight: '8px',
};

const createMessageHandler = (type: MessageLevel) => {
  return (content: string | any) => {
    const { Icon, color } = iconConfig[type];
    const baseParams = typeof content === 'string' ? { content } : content;

    return message.open({
      type,
      icon: (
        <Icon
          style={{
            ...iconStyle,
            color,
          }}
        />
      ),
      ...baseParams,
    });
  };
};

const NewMessage = {
  success: createMessageHandler('success'),
  error: createMessageHandler('error'),
  info: createMessageHandler('info'),
  warning: createMessageHandler('warning'),
};

export default NewMessage;

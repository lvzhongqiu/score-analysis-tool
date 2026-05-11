import { Spin } from 'antd';

const Loading = () => {
  return (
    <div style={{ width: '100%', height: '100vh' }}>
      <Spin
        size="large"
        style={{ position: 'absolute', top: '20%', left: '50%', transform: 'translate(-50%,-50%)' }}
      />
    </div>
  );
};

export default Loading;

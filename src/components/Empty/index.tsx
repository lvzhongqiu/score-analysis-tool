import empty from '@/assets/images/empty.png';

const Empty = ({ msg = '暂无数据', style = {} }: { msg?: any; style?: any }) => {
  return (
    <div style={{ textAlign: 'center', margin: 'auto', ...style }}>
      <img src={empty} width={105} /> <br />
      <p style={{ color: '#B7B7B7', marginTop: '16px', fontSize: 16, fontWeight: 400 }}>{msg}</p>
    </div>
  );
};

export default Empty;

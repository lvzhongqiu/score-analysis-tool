// 获取个人信息
export const getCurrentUser = async () => {
  return Promise.resolve({
    code: 200,
    data: {
      id: 1,
      name: 'admin',
      avatar: 'https://gw.alipayobjects.com/zos/antfincdn/XAosXuNZyF/BiazfanxmamNRoxxVxka.png',
      email: 'admin@admin.com',
      phone: '12345678901',
      role: 'admin',
      status: 1,
      createTime: '2021-01-01 00:00:00',
      updateTime: '2021-01-01 00:00:00',
    },
  });
};

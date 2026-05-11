import type { MenuProps } from 'antd';
import MenuItem from 'antd/es/menu/MenuItem';
import { CustomIcon } from '@/components';

// eslint-disable-next-line no-redeclare
type MenuItem = Required<MenuProps>['items'][number];

function getItem(
  label: React.ReactNode | object,
  key: React.Key,
  permissions?: string[],
  icon?: React.ReactNode,
  children?: MenuItem[],
  type?: 'group',
): MenuItem {
  // eslint-disable-next-line @typescript-eslint/consistent-type-assertions
  return {
    key,
    icon,
    children,
    label,
    type,
    permissions,
  } as MenuItem;
}
export const routes: MenuItem[] = [
  getItem(
    '成绩分析',
    '/index',
    [],
    <CustomIcon style={{ fontSize: 24 }} iconName={'icon-tongyongxing_shouyex'} />,
  )
];

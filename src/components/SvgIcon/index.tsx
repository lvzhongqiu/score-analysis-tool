import { Icon } from 'umi';
import styles from './index.less';

export default function SvgIcon({ iconName, size = 20, className, ...rest }: any) {
  return (
    <Icon
      className={[styles.svgIcon, className].join(' ')}
      icon={`local:${iconName}`}
      width={`${size}px`}
      height={`${size}px`}
      {...rest}
    />
  );
}

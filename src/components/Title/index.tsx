import classnames from 'classnames';
import { ReactElement, ReactNode } from 'react';
import styles from './index.less';

export interface titleType {
  title: string | ReactElement;
  className?: string;
  extra?: ReactNode;
  isShowSpot?: boolean;
  [rest: string]: any;
}
export default function Title({ title, className, extra, isShowSpot = true, ...rest }: titleType) {
  return (
    <div className={styles.titleBox} {...rest}>
      <h3 className={classnames(styles.commonTitle, className)}>
        {isShowSpot ? <span className={styles.spot} /> : null}
        <>{title}</>
      </h3>
      {extra || null}
    </div>
  );
}

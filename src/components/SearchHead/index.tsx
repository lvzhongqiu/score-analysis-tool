import {
  CSSProperties,
  Dispatch,
  ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { Button, Form } from 'antd';
import type { FormInstance } from 'antd/es/form';
import styles from './index.less';

interface SearchItem {
  name: string;
  label: string;
  element: ReactNode;
  style?: CSSProperties;
}

interface SearchHeadType {
  form: FormInstance;
  onFinish: (values: any) => void;
  onReset?: () => void;
  setParams: Dispatch<any>;
  arrFormItem: SearchItem[];
  style?: CSSProperties;
  className?: string;
  isReset?: boolean;
}

const SearchHead = ({
  form,
  onFinish,
  setParams,
  arrFormItem,
  style,
  className = '',
  onReset,
  isReset = true,
}: SearchHeadType) => {
  const [isExpand, setIsExpand] = useState<boolean>(false);
  const [num, setNum] = useState<number>(4);

  const searchWrapperRef = useRef<HTMLDivElement | null>(null);

  const calcNum = useCallback((width: number) => {
    if (width < 800) return 1;
    if (width < 1280) return 2;
    if (width < 1615) return 3;
    return 4;
  }, []);

  const handleResize = useCallback(() => {
    const width = searchWrapperRef.current?.clientWidth || 0;
    const next = calcNum(width);
    setNum((prev) => (prev === next ? prev : next));
  }, [calcNum]);

  useEffect(() => {
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [handleResize]);

  const handleReset = useCallback(() => {
    form.resetFields();
    setParams({});
    onReset?.();
  }, [form, setParams, onReset]);

  return (
    <div ref={searchWrapperRef} className={`${styles.searchWrapper} ${className}`} style={style}>
      <Form form={form} layout="inline" colon={false} onFinish={onFinish} labelAlign="left">
        <div className={styles.searchBox}>
          <div className={styles.left} style={{ height: isExpand ? 'auto' : '52px' }}>
            {arrFormItem?.map((item) => (
              <Form.Item
                key={item.name}
                className={styles.formItem}
                style={{ ...(item.style || {}), width: `calc(100% / ${num})` }}
                name={item.name}
                label={item.label}
              >
                {item.element}
              </Form.Item>
            ))}
          </div>

          <div
            style={{ alignItems: isExpand ? 'flex-end' : 'flex-start' }}
            className={styles.middle}
          >
            {arrFormItem && arrFormItem.length > num ? (
              <a onClick={() => setIsExpand((v) => !v)} className={styles.expand}>
                {isExpand ? '收起' : '展开'}{' '}
                <i
                  style={{ fontSize: '20px' }}
                  className={`iconfont ${
                    !isExpand ? 'icon-fangxiang_danjiantou_xia' : 'icon-fangxiang_danjiantou_shang'
                  }`}
                />
              </a>
            ) : null}
          </div>

          <div className={styles.right}>
            {isReset ? <Button onClick={handleReset}>重置</Button> : null}
            <Button style={{ marginLeft: 8 }} type="primary" htmlType="submit">
              查询
            </Button>
          </div>
        </div>
      </Form>
    </div>
  );
};

export default SearchHead;

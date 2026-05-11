import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import ReactList from 'react-list';
import { Modal } from 'antd';
import { ExclamationCircleFilled } from '@ant-design/icons';
import { CustomIcon, NewTag } from '@/components';
import { FileUploadStatusEnum } from '@/utils/enums';
import NewMessage from '../NewMessage';
import RequestQueue from './request-queue';
import styles from './index.less';

// 创建全局上下文
const UploadModalContext = createContext<any>({});

const Queue = new RequestQueue(2);

const allowedExtensions = [
  'md',
  'json',
  'jsonl',
  'csv',
  'pdf',
  'docx',
  'doc',
  'ppt',
  'pptx',
  'txt',
  'xml',
  'xlsx',
  'xls',
  'xlsd',
  'xml',
  'png',
  'jpg',
  'jpeg',
  'bmp',
  'mp3',
  'wav',
  'mp4',
];

export function UploadModalProvider({ children }: { children: React.ReactNode }) {
  const inputRef = useRef<any>();
  const [refreshHandler, setRefreshHandler] = useState<any>(null);
  const [visible, setVisible] = useState<string>('hide');
  const [uploadList, setUploadList] = useState<any>([]);

  const showModal = useCallback((refresh = () => {}) => {
    setRefreshHandler(() => refresh());
    inputRef.current?.click();
  }, []);

  // 队列单体
  const asyncTask = (file: any) => {
    return () => {
      return new Promise((resolve) => {
        const { uid }: { uid: string } = file.customData;
        const form = new FormData(); // FormData 对象
        form.append('file', file); // 文件对象
        const xhr = new XMLHttpRequest();
        xhr.upload.onprogress = (evt: any) => {
          evt?.total &&
            updateUploadList(uid, {
              status: 1,
              percent: Math.round((evt.loaded / evt.total) * 100),
            });
        };

        xhr.open('post', `/api/file/common/upload`, true);
        xhr.setRequestHeader(
          'Authorization',
          `Bearer ${localStorage.getItem('accessToken') || ''}`,
        );
        xhr.onload = (res) => {
          const target: any = res.target || {};
          const data: any = {};
          let response;
          try {
            response = target.response ? JSON.parse(target.response) : {};
          } catch (err) {
            // console.log(err);
          }
          if (target.status === 200) {
            if (response?.code === 200) {
              data.data = response?.data;
              data.status = 2;
              data.percent = 100;
            } else {
              data.status = -1;
              data.message = response?.message;
            }
          } else if (
            target.status === 504 &&
            target.statusText.toLowerCase().includes('time-out')
          ) {
            data.status = -1;
            data.message = '上传超时';
          } else {
            data.status = -1;
            data.message = response?.message || '未知错误';
          }
          updateUploadList(uid, data);
          resolve(res);
        };
        xhr.onerror = (err) => {
          const { target }: { target: any } = err;
          updateUploadList(uid, {
            status: -1,
            message: target.readyState === 4 && target.status === 0 ? '网络异常' : '未知错误',
          });
          resolve(err);
        };
        xhr.onabort = (err) => {
          resolve(err);
        };
        xhr.send(form);
        updateUploadList(uid, { xhr, status: 1 });
      });
    };
  };

  const updateUploadList = (uid: string, data: any) => {
    setUploadList((list: any) => {
      return list.map((file: any) => {
        if (file.customData.uid === uid) {
          file.customData = {
            ...file.customData,
            ...data,
          };

          if (data.status === 2) {
            file.customData.refreshHandler?.(file);
          }
        }
        return file;
      });
    });
  };

  // 取消网络请求
  const cancleUploadFile = (file: any) => {
    const { xhr, status }: { xhr: any; status: number } = file.customData;
    if (xhr && xhr.abort && status === 1) xhr.abort();
  };

  const fileChange = () => {
    const files: any[] = Array.prototype.slice.call(inputRef.current?.files);
    inputRef.current.value = '';

    if (files?.length > 10) {
      NewMessage.error('一次最多只能上传10个文件！');
      return;
    }

    if (files.length) {
      const taskList: any[] = [];
      const addUplodList: any[] = [];
      const sizeErrorFiles: any[] = [];
      const typeErrorFiles: any[] = [];

      files.forEach((file: any, i) => {
        const { size, name } = file;
        const index = name.lastIndexOf('.');
        const suffer = name.substring(+index + 1, name.length).toLowerCase();
        const uid = `${new Date().valueOf()}${i}`;
        if (size / 1024 / 1024 / 1024 > 1) {
          sizeErrorFiles.push(file);
        } else if (!allowedExtensions.includes(suffer)) {
          typeErrorFiles.push(file);
        } else {
          let fileSize = '';
          if (size > 1024 * 1024 * 1024) {
            fileSize = `${(Math.round((size * 100) / (1024 * 1024 * 1024)) / 100).toString()} GB`;
          } else if (size > 1024 * 1024) {
            fileSize = `${(Math.round((size * 100) / (1024 * 1024)) / 100).toString()} MB`;
          } else {
            fileSize = `${(Math.round((size * 100) / 1024) / 100).toString()} KB`;
          }

          file.customData = {
            message: '',
            status: 0,
            name,
            size,
            uid,
            fileSize,
            refreshHandler,
          };
          taskList.push(asyncTask(file));
          addUplodList.push(file);
        }
      });
      if (sizeErrorFiles.length) {
        NewMessage.error(
          `"${sizeErrorFiles[0].name}"等${sizeErrorFiles.length}个文件超出1G，文件已过滤！`,
        );
      }
      if (typeErrorFiles.length) {
        NewMessage.error(
          `"${typeErrorFiles[0].name}"等${typeErrorFiles.length}个文件类型不符合要求，文件已过滤！`,
        );
      }
      if (taskList.length) {
        const newUploadList = [...uploadList, ...addUplodList];
        setUploadList(newUploadList);
        taskList.forEach((it: any) => {
          Queue.add(it);
        });
        visible === 'hide' && setVisible('max');
      }
    }
  };

  const close = () => {
    if (uploadList.some((it: any) => [0, 1].includes(it.customData.status))) {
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
        width: 428,
        className: 'confirmModal',
        title: `是否完成正在上传的文件后离开？`,
        content: '离开后，列表中未完成的文件将放弃上传。',
        cancelText: '确认离开',
        okText: '继续',
        onCancel: () => {
          Queue.stop();
          uploadList.forEach((file: any) => {
            cancleUploadFile(file);
          });
          setVisible('hide');
          setUploadList([]);
        },
      });
    } else {
      setVisible('hide');
      setUploadList([]);
    }
  };

  const handlerBeforeunload = (event: any) => {
    if (uploadList.some((it: any) => [0, 1].includes(it.customData.status))) {
      event.preventDefault();
      event.returnValue = '离开后，列表中未完成的文件将放弃上传。';
    }
  };

  useEffect(() => {
    if (visible !== 'hide') {
      window.addEventListener('beforeunload', handlerBeforeunload);
    } else {
      window.removeEventListener('beforeunload', handlerBeforeunload);
    }
  }, [visible]);

  return (
    <UploadModalContext.Provider value={{ showModal }}>
      {children}
      {createPortal(
        <div className={styles.uploadModal}>
          <input
            ref={inputRef}
            style={{ display: 'none', width: 0, height: 0 }}
            type="file"
            accept={allowedExtensions.join(',')}
            multiple
            onChange={() => fileChange()}
          />
          {visible !== 'hide' && (
            <div
              className={[
                visible === 'max' ? styles.max : '',
                visible === 'min' ? styles.min : '',
              ].join(' ')}
            >
              <div className={styles.title}>
                <div className={styles.text}>
                  正在上传（
                  {uploadList.filter((item: any) => [0, 1].includes(item.customData.status)).length}
                  /{uploadList.length}）
                </div>
                <div className={styles.btns}>
                  <span
                    onClick={() => {
                      if (visible === 'max') {
                        setVisible('min');
                      } else {
                        setVisible('max');
                      }
                    }}
                  >
                    <CustomIcon
                      style={{ marginRight: 8 }}
                      iconName={
                        visible === 'max' ? 'icon-tishi_jianhao_moren' : 'icon-tongyong_quanping'
                      }
                    />
                  </span>
                  <span onClick={close}>
                    <CustomIcon iconName="icon-tishi_chahao_moren" />
                  </span>
                </div>
              </div>
              {visible === 'max' && (
                <div className={styles.table}>
                  <div className={styles.header}>
                    <div>文件名称</div>
                    {/* <div>文件来源</div> */}
                    <div>文件大小</div>
                    <div>状态</div>
                  </div>
                  <div className={styles.body}>
                    <ReactList
                      itemRenderer={(index: number) => {
                        const { customData } = uploadList[index];
                        return (
                          <div className={styles.listItem} key={customData.uid}>
                            <div>
                              {customData.status === 1 && (
                                <div
                                  className={styles.process}
                                  style={{ width: `${customData.percent}%` }}
                                />
                              )}
                              <div className={styles.name} title={customData.name}>
                                {customData.name}
                              </div>
                            </div>
                            <div>{customData.fileSize}</div>
                            <div>
                              <NewTag
                                color={FileUploadStatusEnum.raw(customData.status)?.color}
                                content={FileUploadStatusEnum.raw(customData.status)?.label}
                              />
                            </div>
                          </div>
                        );
                      }}
                      length={uploadList.length}
                      type="uniform"
                    />
                  </div>
                </div>
              )}
            </div>
          )}
        </div>,
        document.body,
      )}
    </UploadModalContext.Provider>
  );
}

export const useUploadModal = () => {
  const context = useContext(UploadModalContext);
  if (!context) {
    throw new Error('useUploadModal must be used within a UploadModalProvider');
  }
  return context;
};

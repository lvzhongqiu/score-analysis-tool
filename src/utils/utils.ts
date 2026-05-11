import { getDvaApp } from 'umi';

export const routePrefix = '';


// 每三位加逗号，num为保留几位小数
export const formatNumber = (num = 0, fixNum = 0) => {
  if (Number.isNaN(Number(num))) {
    return num;
  }
  const newFixNum = fixNum || `${num}`.split('.')[1]?.length || 0;
  const number = Number(num).toFixed(newFixNum).toString().split('.');

  return `${number[0].replace(/(\d{1,3})(?=(\d{3})+(?:$|\.))/g, '$1,')}${
    number[1] ? `.${number[1]}` : ''
  }`;
};

// 获取字符串长度
export const getStringLen = (string: string) => {
  let len = 0;
  for (let i = 0; i < string?.length; i++) {
    if (string.charCodeAt(i) > 127 || string.charCodeAt(i) === 94) {
      len += 2;
    } else {
      len++;
    }
  }
  return len;
};

// 判断是否为闰年
export const isLeapYear = (year: number) => {
  // 如果年份能被400整除，则是闰年
  if (year % 400 === 0) {
    return true;
  }
  // 如果年份能被100整除，则不是闰年
  if (year % 100 === 0) {
    return false;
  }
  // 如果年份能被4整除，则是闰年
  if (year % 4 === 0) {
    return true;
  }
  // 其他情况不是闰年
  return false;
};

// 数字转中文
export const numberToChinese: (num: number) => string = (num: number) => {
  if (num < 0) return `负${numberToChinese(-num)}`;
  if (num === 0) return '零';
  if (num < 10) return ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'][num];

  const units = ['', '十', '百', '千'];
  const bigUnits = ['', '万', '亿', '兆'];
  let str = '';

  function convertSection(n: number) {
    let s = '';
    let unitIndex = 0;
    while (n > 0) {
      const digit = n % 10;
      if (digit !== 0) {
        s =
          ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'][digit] +
          units[unitIndex] +
          s;
      } else if (s !== '') {
        s = `零${s}`;
      }
      n = Math.floor(n / 10);
      unitIndex++;
    }
    return s.replace(/零+$/, '').replace(/^零/, '');
  }

  let sectionIndex = 0;
  while (num > 0) {
    const section = num % 10000;
    if (section !== 0) {
      const sectionStr = convertSection(section);
      str = sectionStr + bigUnits[sectionIndex] + str;
    }
    num = Math.floor(num / 10000);
    sectionIndex++;
  }

  return str.replace(/^一十/, '十').replace(/零+/g, '零').replace(/零$/, '');
};

// 通用轮询函数
export const pollWithTimeout = async (
  fetchFunction: () => Promise<any>,
  checkCondition: (result: any) => boolean,
  interval: number,
  timeout: number,
) => {
  const startTime = Date.now();
  const poll = async (resolve: any, reject: any) => {
    try {
      const result = await fetchFunction();
      if (checkCondition(result)) {
        resolve(result);
      } else if (Date.now() - startTime >= timeout) {
        reject(new Error('Polling timed out'));
      } else {
        setTimeout(() => poll(resolve, reject), interval);
      }
    } catch (error) {
      reject(error);
    }
  };
  return new Promise(poll);
};

// 获取第一个p标签的内容
export const getFirstPTextContent = (htmlString: string) => {
  // 创建临时div元素
  const tempDiv: any = document.createElement('div');
  // 使用超文本标记语言内容设置div的innerHTML
  tempDiv.innerHTML = htmlString;
  // 使用querySelector选择第一个<p>元素并检索其文本内容
  const firstParagraphText = tempDiv?.querySelector('p')?.textContent;
  return firstParagraphText?.trim() || '';
};

// 添加http
export const addHttpToLink = (link: string) => {
  if (link && !/^https?:\/\//i.test(link)) {
    return `http://${link}`;
  }
  return link;
};

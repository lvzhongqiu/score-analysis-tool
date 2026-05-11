import { useCallback, useMemo, useState } from 'react';
import {
  Alert,
  Card,
  Col,
  Empty,
  Form,
  InputNumber,
  Row,
  Select,
  Space,
  Statistic,
  Table,
  Tag,
  Typography,
  Upload,
  message,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  BarChartOutlined,
  CheckCircleFilled,
  CloudUploadOutlined,
  PieChartOutlined,
  RadarChartOutlined,
} from '@ant-design/icons';
import ReactECharts from 'echarts-for-react';
import {
  type GradeRow,
  type ParseGradeExcelResult,
  DEFAULT_THRESHOLDS_BY_SUBJECT,
  type ScoredSubjectKey,
  SCORED_SUBJECT_KEYS,
  type SubjectKey,
  type SubjectThresholdDefaults,
  SUBJECT_OPTIONS,
  parseGradeExcel,
} from '@/utils/gradeExcel';
import styles from './index.less';

const { Title, Text } = Typography;

function initThresholdsFromDefaults(): Record<ScoredSubjectKey, SubjectThresholdDefaults> {
  return Object.fromEntries(
    SCORED_SUBJECT_KEYS.map((k) => [k, { ...DEFAULT_THRESHOLDS_BY_SUBJECT[k] }]),
  ) as Record<ScoredSubjectKey, SubjectThresholdDefaults>;
}

interface ClassStatsRow {
  key: string;
  className: string;
  avgScore: number;
  excellentRate: number;
  passRate: number;
  poorRate: number;
  total: number;
  excellentCnt: number;
  passOkCnt: number;
  failCnt: number;
}

function formatPercent(n: number) {
  return `${n.toFixed(1)}%`;
}

function buildClassStats(
  rows: GradeRow[],
  classFilter: string[],
  excellentLine: number,
  passLine: number,
  poorLine: number,
  computeRates: boolean,
): ClassStatsRow[] {
  const filtered =
    classFilter.length > 0 ? rows.filter((r) => classFilter.includes(r.className)) : rows.slice();

  const byClass = new Map<string, GradeRow[]>();
  for (const r of filtered) {
    const list = byClass.get(r.className) ?? [];
    list.push(r);
    byClass.set(r.className, list);
  }

  const keys = [...byClass.keys()].sort((a, b) => {
    const na = Number.parseInt(a, 10);
    const nb = Number.parseInt(b, 10);
    if (Number.isFinite(na) && Number.isFinite(nb)) return na - nb;
    return a.localeCompare(b, 'zh-CN');
  });

  return keys.map((className) => {
    const list = byClass.get(className) ?? [];
    const total = list.length;
    const sum = list.reduce((s, x) => s + x.score, 0);
    const avgScore = total > 0 ? sum / total : 0;
    if (!computeRates) {
      return {
        key: className,
        className,
        avgScore,
        excellentRate: 0,
        passRate: 0,
        poorRate: 0,
        total,
        excellentCnt: 0,
        passOkCnt: 0,
        failCnt: 0,
      };
    }
    let excellentCnt = 0;
    let passOkCnt = 0;
    let poorCnt = 0;
    let failCnt = 0;
    for (const { score } of list) {
      if (score >= excellentLine) excellentCnt += 1;
      if (score >= passLine) passOkCnt += 1;
      if (score < poorLine) poorCnt += 1;
      if (score < passLine) failCnt += 1;
    }
    return {
      key: className,
      className,
      avgScore,
      excellentRate: total ? (excellentCnt / total) * 100 : 0,
      passRate: total ? (passOkCnt / total) * 100 : 0,
      poorRate: total ? (poorCnt / total) * 100 : 0,
      total,
      excellentCnt,
      passOkCnt,
      failCnt,
    };
  });
}

export default function GradeIndexPage() {
  const [parsed, setParsed] = useState<ParseGradeExcelResult | null>(null);
  const [subject, setSubject] = useState<SubjectKey>('total');
  const [thresholdsBySubject, setThresholdsBySubject] =
    useState<Record<ScoredSubjectKey, SubjectThresholdDefaults>>(initThresholdsFromDefaults);
  const [classFilter, setClassFilter] = useState<string[]>([]);
  /** 已成功解析到内存的文件名，用于页面上显性展示当前数据源 */
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);

  const isTotalSubject = subject === 'total';
  const currentThresholds = !isTotalSubject ? thresholdsBySubject[subject] : null;

  const currentRows = useMemo(() => {
    if (!parsed) return [];
    return parsed.rowsBySubject[subject] ?? [];
  }, [parsed, subject]);

  const allClassOptions = useMemo(() => {
    const set = new Set<string>();
    for (const r of currentRows) set.add(r.className);
    return [...set].sort((a, b) => {
      const na = Number.parseInt(a, 10);
      const nb = Number.parseInt(b, 10);
      if (Number.isFinite(na) && Number.isFinite(nb)) return na - nb;
      return a.localeCompare(b, 'zh-CN');
    });
  }, [currentRows]);

  const classStats = useMemo(() => {
    const ex = currentThresholds?.excellentLine ?? 0;
    const pa = currentThresholds?.passLine ?? 0;
    const po = currentThresholds?.poorLine ?? 0;
    return buildClassStats(currentRows, classFilter, ex, pa, po, !isTotalSubject);
  }, [currentRows, classFilter, currentThresholds, isTotalSubject]);

  const overview = useMemo(() => {
    const rows =
      classFilter.length > 0 ? currentRows.filter((r) => classFilter.includes(r.className)) : currentRows;
    const n = rows.length;
    if (!n) return { total: 0, avg: 0 };
    const sum = rows.reduce((s, r) => s + r.score, 0);
    return { total: n, avg: sum / n };
  }, [currentRows, classFilter]);

  const histogramData = useMemo(() => {
    const rows =
      classFilter.length > 0 ? currentRows.filter((r) => classFilter.includes(r.className)) : currentRows;
    if (!rows.length) return [];

    if (subject === 'total') {
      const scores = rows.map((r) => r.score);
      const lo = Math.min(...scores);
      const hi = Math.max(...scores);
      if (hi <= lo) {
        return [{ name: `${lo.toFixed(1)}`, value: rows.length }];
      }
      const step = (hi - lo) / 5;
      const counts = [0, 0, 0, 0, 0];
      for (const { score } of rows) {
        let idx = Math.floor((score - lo) / step);
        if (idx >= 5) idx = 4;
        if (idx < 0) idx = 0;
        counts[idx] += 1;
      }
      const labels = [0, 1, 2, 3, 4].map((i) => {
        const a = lo + i * step;
        const b = i === 4 ? hi : lo + (i + 1) * step;
        return i === 4 ? `${a.toFixed(0)}~${b.toFixed(0)}` : `[${a.toFixed(0)},${b.toFixed(0)})`;
      });
      return labels.map((name, i) => ({ name, value: counts[i] }));
    }

    const bins = [
      { label: '[0,60)', min: 0, max: 60 },
      { label: '[60,70)', min: 60, max: 70 },
      { label: '[70,80)', min: 70, max: 80 },
      { label: '[80,90)', min: 80, max: 90 },
      { label: '90+', min: 90, max: Infinity },
    ];
    const counts = bins.map(() => 0);
    for (const { score } of rows) {
      for (let i = 0; i < bins.length; i += 1) {
        const { min, max } = bins[i];
        if (score >= min && (max === Infinity ? true : score < max)) {
          counts[i] += 1;
          break;
        }
      }
    }
    return bins.map((b, i) => ({ name: b.label, value: counts[i] }));
  }, [currentRows, classFilter, subject]);

  const scoreRefMax = useMemo(() => {
    if (!currentRows.length) return 100;
    let m = 0;
    for (const r of currentRows) m = Math.max(m, r.score);
    return Math.max(m, 100);
  }, [currentRows]);

  const barOption = useMemo(() => {
    return {
      tooltip: { trigger: 'axis' },
      grid: { left: 48, right: 24, top: 32, bottom: 40 },
      xAxis: { type: 'category', data: classStats.map((c) => `${c.className}班`) },
      yAxis: { type: 'value', name: '平均分' },
      series: [
        {
          name: '平均分',
          type: 'bar',
          data: classStats.map((c) => Number(c.avgScore.toFixed(2))),
          itemStyle: { color: '#1677ff' },
        },
      ],
    };
  }, [classStats]);

  const stackedOption = useMemo(() => {
    const cats = classStats.map((c) => `${c.className}班`);
    const ex = classStats.map((c) => c.excellentCnt);
    const mid = classStats.map((c) => Math.max(0, c.passOkCnt - c.excellentCnt));
    const fail = classStats.map((c) => c.failCnt);
    return {
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
      legend: { data: ['优秀', '及格', '不及格'] },
      grid: { left: 48, right: 24, top: 48, bottom: 40 },
      xAxis: { type: 'category', data: cats },
      yAxis: { type: 'value', name: '人数' },
      series: [
        { name: '优秀', type: 'bar', stack: 't', data: ex, itemStyle: { color: '#52c41a' } },
        { name: '及格', type: 'bar', stack: 't', data: mid, itemStyle: { color: '#1677ff' } },
        { name: '不及格', type: 'bar', stack: 't', data: fail, itemStyle: { color: '#ff4d4f' } },
      ],
    };
  }, [classStats]);

  const histOption = useMemo(() => {
    return {
      tooltip: { trigger: 'axis' },
      grid: { left: 48, right: 24, top: 32, bottom: 48 },
      xAxis: { type: 'category', data: histogramData.map((d) => d.name), name: '分数段' },
      yAxis: { type: 'value', name: '人数' },
      series: [
        {
          name: '人数',
          type: 'bar',
          data: histogramData.map((d) => d.value),
          itemStyle: { color: '#722ed1' },
        },
      ],
    };
  }, [histogramData]);

  const radarOption = useMemo(() => {
    const indicators = [
      { name: '平均分(折算)', max: 100 },
      { name: '优秀率(%)', max: 100 },
      { name: '及格率(%)', max: 100 },
    ];
    const seriesData = classStats.map((c) => ({
      name: `${c.className}班`,
      value: [
        scoreRefMax > 0 ? Math.min(100, (c.avgScore / scoreRefMax) * 100) : 0,
        Number(c.excellentRate.toFixed(1)),
        Number(c.passRate.toFixed(1)),
      ],
    }));
    return {
      tooltip: {},
      legend: {
        type: 'scroll',
        bottom: 0,
        data: seriesData.map((s) => s.name),
      },
      radar: {
        indicator: indicators,
        center: ['50%', '46%'],
        radius: '58%',
      },
      series: [
        {
          type: 'radar',
          data: seriesData,
        },
      ],
    };
  }, [classStats, scoreRefMax]);

  const hasImportedScoreRows = useMemo(() => {
    if (!parsed) return false;
    return (Object.keys(parsed.rowsBySubject) as SubjectKey[]).some(
      (k) => parsed.rowsBySubject[k].length > 0,
    );
  }, [parsed]);

  const onUpload = useCallback((file: File) => {
    const name = file.name;
    const reader = new FileReader();
    reader.onload = () => {
      const buf = reader.result;
      if (!(buf instanceof ArrayBuffer)) {
        message.error('读取文件失败');
        setUploadedFileName(null);
        return;
      }
      try {
        const result = parseGradeExcel(buf);
        if (!result.classCol) {
          message.error('未找到「班级」列，请检查表头');
          setParsed(null);
          setUploadedFileName(null);
          return;
        }
        const hasAny = (Object.keys(result.rowsBySubject) as SubjectKey[]).some(
          (k) => result.rowsBySubject[k].length > 0,
        );
        setUploadedFileName(name);
        if (!hasAny) {
          message.warning('未解析到有效分数列，请确认存在总分或语文分数、历史分数等列');
          setParsed(result);
          return;
        }
        setParsed(result);
        setClassFilter([]);
        message.success(`已导入 ${result.sheetRowCount} 行数据`);
      } catch (e) {
        console.error(e);
        message.error('解析 Excel 失败，请检查格式');
        setParsed(null);
        setUploadedFileName(null);
      }
    };
    reader.readAsArrayBuffer(file);
    return false;
  }, []);

  const subjectColOk = parsed ? parsed.scoreCols[subject] !== null : true;

  const patchCurrentThreshold = (patch: Partial<SubjectThresholdDefaults>) => {
    if (subject === 'total') return;
    setThresholdsBySubject((prev) => ({
      ...prev,
      [subject]: { ...prev[subject], ...patch },
    }));
  };

  const tableColumns = useMemo((): ColumnsType<ClassStatsRow> => {
    const cols: ColumnsType<ClassStatsRow> = [
      { title: '班级', dataIndex: 'className', key: 'className', width: 100 },
      {
        title: '平均分',
        dataIndex: 'avgScore',
        key: 'avgScore',
        render: (v: number) => v.toFixed(2),
        sorter: (a: ClassStatsRow, b: ClassStatsRow) => a.avgScore - b.avgScore,
      },
    ];
    if (!isTotalSubject) {
      cols.push(
        {
          title: '优秀率',
          dataIndex: 'excellentRate',
          key: 'excellentRate',
          render: (v: number) => formatPercent(v),
          sorter: (a: ClassStatsRow, b: ClassStatsRow) => a.excellentRate - b.excellentRate,
        },
        {
          title: '及格率',
          dataIndex: 'passRate',
          key: 'passRate',
          render: (v: number) => formatPercent(v),
          sorter: (a: ClassStatsRow, b: ClassStatsRow) => a.passRate - b.passRate,
        },
        {
          title: '过差率',
          dataIndex: 'poorRate',
          key: 'poorRate',
          render: (v: number) => formatPercent(v),
          sorter: (a: ClassStatsRow, b: ClassStatsRow) => a.poorRate - b.poorRate,
        },
      );
    }
    cols.push({ title: '人数', dataIndex: 'total', key: 'total', width: 88 });
    return cols;
  }, [isTotalSubject]);

  const subjectLabel = SUBJECT_OPTIONS.find((o) => o.value === subject)?.label ?? subject;

  return (
    <div className={styles.page}>
      <Title level={4} className={styles.title}>
        成绩分析
      </Title>

      <Card
        className={styles.section}
        title="上传数据"
        size="small"
        extra={
          uploadedFileName && parsed ? (
            <Tag icon={<CheckCircleFilled />} color="success">
              已加载数据文件
            </Tag>
          ) : null
        }
      >
        <Upload.Dragger
          accept=".xlsx,.xls"
          showUploadList={false}
          beforeUpload={onUpload}
          maxCount={1}
        >
          <p className="ant-upload-drag-icon">
            <CloudUploadOutlined />
          </p>
          <p className="ant-upload-text">点击或拖拽 Excel 到此上传</p>
          <p className="ant-upload-hint">需包含「班级」列及各科分数字段（如总分、语文分数、历史分数、道法分数等）</p>
        </Upload.Dragger>
        {uploadedFileName && parsed ? (
          <Alert
            className={styles.uploadAlert}
            type={hasImportedScoreRows ? 'success' : 'warning'}
            showIcon
            message={
              <Space wrap>
                <span className={styles.uploadAlertLabel}>当前数据文件</span>
                <Tag className={styles.uploadFileTag}>{uploadedFileName}</Tag>
                <span className={styles.uploadAlertMeta}>
                  表内共 {parsed.sheetRowCount} 行（含表头以下）
                  {hasImportedScoreRows ? ' · 已提取有效成绩记录' : ' · 未识别到分数字段'}
                </span>
              </Space>
            }
          />
        ) : null}
      </Card>

      <Card className={styles.section} title="控制面板" size="small">
        <Form layout="inline" className={styles.controlForm}>
          <Form.Item label="班级筛选">
            <Select
              mode="multiple"
              allowClear
              placeholder="全部班级"
              style={{ minWidth: 220 }}
              value={classFilter.length ? classFilter : undefined}
              onChange={(v) => setClassFilter(v ?? [])}
              options={allClassOptions.map((c) => ({ label: `${c}班`, value: c }))}
            />
          </Form.Item>
          <Form.Item label="科目">
            <Select<SubjectKey>
              style={{ width: 160 }}
              value={subject}
              options={SUBJECT_OPTIONS}
              onChange={setSubject}
            />
          </Form.Item>
          {!isTotalSubject && currentThresholds ? (
            <>
              <Form.Item label="优秀线(≥)">
                <InputNumber
                  min={0}
                  max={1000}
                  value={currentThresholds.excellentLine}
                  onChange={(v) =>
                    patchCurrentThreshold({
                      excellentLine: v ?? currentThresholds.excellentLine,
                    })
                  }
                />
              </Form.Item>
              <Form.Item label="及格线(≥)">
                <InputNumber
                  min={0}
                  max={1000}
                  value={currentThresholds.passLine}
                  onChange={(v) =>
                    patchCurrentThreshold({
                      passLine: v ?? currentThresholds.passLine,
                    })
                  }
                />
              </Form.Item>
              <Form.Item label="过差线(&lt;)">
                <InputNumber
                  min={0}
                  max={1000}
                  value={currentThresholds.poorLine}
                  onChange={(v) =>
                    patchCurrentThreshold({
                      poorLine: v ?? currentThresholds.poorLine,
                    })
                  }
                  title="低于该分数计为过差"
                />
              </Form.Item>
            </>
          ) : (
            <Form.Item>
              <Text type="secondary">当前为总分：仅统计平均分与分布，不设置及格/优秀线。</Text>
            </Form.Item>
          )}
        </Form>
        {parsed && !subjectColOk ? (
          <Text type="danger">当前科目在表中未找到对应列，请检查表头命名。</Text>
        ) : null}
      </Card>

      {!parsed || !currentRows.length ? (
        <Card>
          <Empty description={parsed ? '当前科目无数据，请切换科目或重新上传' : '请先上传成绩表'} />
        </Card>
      ) : (
        <>
          <Row gutter={[16, 16]} className={styles.section}>
            <Col xs={24} sm={12} md={8}>
              <Card size="small">
                <Statistic title="总人数（当前筛选）" value={overview.total} suffix="人" />
              </Card>
            </Col>
            <Col xs={24} sm={12} md={8}>
              <Card size="small">
                <Statistic
                  title={`平均分 · ${subjectLabel}`}
                  value={overview.avg}
                  precision={2}
                />
              </Card>
            </Col>
            <Col xs={24} sm={24} md={8}>
              <Card size="small">
                <Space direction="vertical" size={0}>
                  <Text type="secondary">阈值说明</Text>
                  <Text>
                    {isTotalSubject
                      ? '总分为汇总分：只做平均分与分数段分布，不计算优秀率、及格率、过差率；切换至单科后可按科目默认阈值调整划线。'
                      : '优秀率：分数 ≥ 优秀线；及格率：分数 ≥ 及格线；过差率：分数 < 过差线；堆叠图为优秀 / 及格 / 不及格三段（不及格 = 低于及格线）。各科阈值独立记忆。'}
                  </Text>
                </Space>
              </Card>
            </Col>
          </Row>

          <Card className={styles.section} title={`班级统计 · ${subjectLabel}`} size="small">
            <Table<ClassStatsRow>
              rowKey="key"
              size="small"
              pagination={{ pageSize: 10, showSizeChanger: true }}
              columns={tableColumns}
              dataSource={classStats}
            />
          </Card>

          <Title level={5} className={styles.chartSectionTitle}>
            图表区
          </Title>
          <Row gutter={[16, 16]}>
            <Col xs={24} lg={12}>
              <Card
                size="small"
                title={
                  <Space>
                    <BarChartOutlined />
                    各班平均分对比
                  </Space>
                }
              >
                <ReactECharts option={barOption} style={{ height: 360 }} />
              </Card>
            </Col>
            <Col xs={24} lg={12}>
              <Card
                size="small"
                title={
                  <Space>
                    <PieChartOutlined />
                    通过率结构（人数堆叠）
                  </Space>
                }
              >
                {isTotalSubject ? (
                  <Empty
                    style={{ margin: '120px 0' }}
                    description="总分为汇总分，不做优秀 / 及格 / 过差人数分层"
                  />
                ) : (
                  <ReactECharts option={stackedOption} style={{ height: 360 }} />
                )}
              </Card>
            </Col>
            <Col xs={24} lg={12}>
              <Card size="small" title="分数段分布（当前筛选全体）">
                <ReactECharts option={histOption} style={{ height: 360 }} />
              </Card>
            </Col>
            <Col xs={24} lg={12}>
              <Card
                size="small"
                title={
                  <Space>
                    <RadarChartOutlined />
                    多班雷达对比（平均分折算 · 优秀率 · 及格率）
                  </Space>
                }
              >
                {isTotalSubject ? (
                  <Empty
                    style={{ margin: '120px 0' }}
                    description="雷达图需单科优秀率、及格率，总分模式下不展示"
                  />
                ) : (
                  <ReactECharts option={radarOption} style={{ height: 400 }} />
                )}
              </Card>
            </Col>
          </Row>
        </>
      )}
    </div>
  );
}

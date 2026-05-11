import * as XLSX from 'xlsx';

/** 行数据：班级 + 当前科目分数 */
export interface GradeRow {
  className: string;
  score: number;
}

export type SubjectKey =
  | 'total'
  | 'chinese'
  | 'english'
  | 'math'
  | 'biology'
  | 'history'
  | 'geography'
  | 'politics';

/** 有独立卷面分、参与及格/优秀统计的科目（不含总分） */
export type ScoredSubjectKey = Exclude<SubjectKey, 'total'>;

export interface SubjectThresholdDefaults {
  excellentLine: number;
  passLine: number;
  poorLine: number;
}

/**
 * 各科初始阈值（总分不参与分层统计，故不在此表）
 * - 语数英：满分按 120 的常见划线
 * - 生史地道：多地区卷面 50 分，按 50 分制给初始线（若表中是百分制，可在面板中改）
 */
export const DEFAULT_THRESHOLDS_BY_SUBJECT: Record<ScoredSubjectKey, SubjectThresholdDefaults> = {
  chinese: { excellentLine: 102, passLine: 72, poorLine: 24 },
  english: { excellentLine: 102, passLine: 72, poorLine: 24 },
  math: { excellentLine: 102, passLine: 72, poorLine: 24 },
  biology: { excellentLine: 42, passLine: 30, poorLine: 30 },
  history: { excellentLine: 42, passLine: 30, poorLine: 30 },
  geography: { excellentLine: 42, passLine: 30, poorLine: 30 },
  politics: { excellentLine: 42, passLine: 30, poorLine: 30 },
};

/** 维护初始阈值顺序（与下拉各科一致时可读） */
export const SCORED_SUBJECT_KEYS: ScoredSubjectKey[] = [
  'chinese',
  'english',
  'math',
  'biology',
  'history',
  'geography',
  'politics',
];

export const SUBJECT_OPTIONS: { label: string; value: SubjectKey }[] = [
  { label: '总分', value: 'total' },
  { label: '语文', value: 'chinese' },
  { label: '英语', value: 'english' },
  { label: '数学', value: 'math' },
  { label: '生物', value: 'biology' },
  { label: '历史', value: 'history' },
  { label: '地理', value: 'geography' },
  { label: '道法', value: 'politics' },
];

const SUBJECT_HEADER_MAP: Record<SubjectKey, string[]> = {
  total: ['总分'],
  chinese: ['语文分数', '语文'],
  english: ['英语分数', '英语'],
  math: ['数学分数', '数学'],
  biology: ['生物分数', '生物'],
  history: ['历史分数', '历史'],
  geography: ['地理分数', '地理'],
  /** 道法 / 道德与法治 */
  politics: ['道法分数', '道法', '道德与法治分数', '道德与法治'],
};

const CLASS_HEADER_CANDIDATES = ['班级', '班級', 'class', 'Class'];

function pickNumeric(val: unknown): number | null {
  if (val === undefined || val === null || val === '') return null;
  if (typeof val === 'number' && !Number.isNaN(val)) return val;
  const s = String(val).trim();
  if (!s) return null;
  const n = Number.parseFloat(s.replace(/,/g, ''));
  return Number.isFinite(n) ? n : null;
}

function normalizeHeader(h: string): string {
  return String(h).trim();
}

function resolveColumnKeys(headers: string[]): {
  classCol: string | null;
  scoreCols: Record<SubjectKey, string | null>;
} {
  const normList = headers.map((h) => normalizeHeader(h));
  const set = new Set(normList);

  let classCol: string | null = null;
  for (const c of CLASS_HEADER_CANDIDATES) {
    if (set.has(normalizeHeader(c))) {
      classCol = headers.find((h) => normalizeHeader(h) === normalizeHeader(c)) ?? null;
      break;
    }
  }

  const scoreCols = {} as Record<SubjectKey, string | null>;
  (Object.keys(SUBJECT_HEADER_MAP) as SubjectKey[]).forEach((sk) => {
    let found: string | null = null;
    for (const cand of SUBJECT_HEADER_MAP[sk]) {
      const hit = headers.find((h) => normalizeHeader(h) === normalizeHeader(cand));
      if (hit) {
        found = hit;
        break;
      }
    }
    scoreCols[sk] = found;
  });

  return { classCol, scoreCols };
}

export interface ParseGradeExcelResult {
  rowsBySubject: Record<SubjectKey, GradeRow[]>;
  classCol: string | null;
  scoreCols: Record<SubjectKey, string | null>;
  sheetRowCount: number;
}

/**
 * 解析第一张工作表：按科目产出带班级、分数的行（无效行会跳过）
 */
export function parseGradeExcel(buffer: ArrayBuffer): ParseGradeExcelResult {
  const wb = XLSX.read(buffer, { type: 'array' });
  const sheetName = wb.SheetNames[0];
  const sheet = wb.Sheets[sheetName];
  const matrix = XLSX.utils.sheet_to_json<(string | number | undefined)[]>(sheet, {
    header: 1,
    defval: undefined,
  }) as (string | number | undefined)[][];

  if (!matrix.length) {
    return {
      rowsBySubject: {
        total: [],
        chinese: [],
        english: [],
        math: [],
        biology: [],
        history: [],
        geography: [],
        politics: [],
      },
      classCol: null,
      scoreCols: {
        total: null,
        chinese: null,
        english: null,
        math: null,
        biology: null,
        history: null,
        geography: null,
        politics: null,
      },
      sheetRowCount: 0,
    };
  }

  const headerRow = matrix[0].map((c) => (c === undefined || c === null ? '' : String(c)));
  const { classCol, scoreCols } = resolveColumnKeys(headerRow);

  const classIdx = classCol !== null ? headerRow.findIndex((h) => normalizeHeader(h) === normalizeHeader(classCol)) : -1;

  const subjectToIdx: Partial<Record<SubjectKey, number>> = {};
  (Object.keys(scoreCols) as SubjectKey[]).forEach((sk) => {
    const colName = scoreCols[sk];
    if (!colName) return;
    const idx = headerRow.findIndex((h) => normalizeHeader(h) === normalizeHeader(colName));
    if (idx >= 0) subjectToIdx[sk] = idx;
  });

  const rowsBySubject: Record<SubjectKey, GradeRow[]> = {
    total: [],
    chinese: [],
    english: [],
    math: [],
    biology: [],
    history: [],
    geography: [],
    politics: [],
  };

  let sheetRowCount = 0;
  for (let r = 1; r < matrix.length; r += 1) {
    const row = matrix[r];
    if (!row || !row.length) continue;
    sheetRowCount += 1;

    if (classIdx < 0) continue;
    const rawClass = row[classIdx];
    if (rawClass === undefined || rawClass === null || String(rawClass).trim() === '') continue;
    const className = String(rawClass).trim();

    (Object.keys(subjectToIdx) as SubjectKey[]).forEach((sk) => {
      const idx = subjectToIdx[sk];
      if (idx === undefined) return;
      const score = pickNumeric(row[idx]);
      if (score === null) return;
      rowsBySubject[sk].push({ className, score });
    });
  }

  return {
    rowsBySubject,
    classCol,
    scoreCols,
    sheetRowCount,
  };
}

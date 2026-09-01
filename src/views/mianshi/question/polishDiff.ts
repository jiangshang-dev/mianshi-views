export type DiffKind = 'same' | 'add' | 'del';

export interface DiffRow {
  kind: DiffKind;
  text: string;
}

/** 按行 LCS，给润色弹窗标出增删。正文过长时只比前 600 行，避免卡死。 */
export function diffLines(original: string, polished: string): DiffRow[] {
  const a = (original || '').replace(/\r\n/g, '\n').split('\n').slice(0, 600);
  const b = (polished || '').replace(/\r\n/g, '\n').split('\n').slice(0, 600);
  const n = a.length;
  const m = b.length;
  const dp: number[][] = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  const out: DiffRow[] = [];
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (a[i] === b[j]) {
      out.push({ kind: 'same', text: a[i] });
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      out.push({ kind: 'del', text: a[i] });
      i++;
    } else {
      out.push({ kind: 'add', text: b[j] });
      j++;
    }
  }
  while (i < n) {
    out.push({ kind: 'del', text: a[i++] });
  }
  while (j < m) {
    out.push({ kind: 'add', text: b[j++] });
  }
  return out;
}

/** 模型偶尔会用围栏包住全文，插入前拆掉 */
export function unwrapMarkdown(raw: string): string {
  let text = (raw || '').trim();
  if (text.startsWith('```')) {
    text = text.replace(/^```[a-zA-Z]*\r?\n?/, '');
    text = text.replace(/\r?\n?```$/, '');
  }
  return text.trim();
}

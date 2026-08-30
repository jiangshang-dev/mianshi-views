export interface OjLangOption {
  value: string;
  label: string;
}

export const CODING_LANGS: OjLangOption[] = [
  { value: 'cpp', label: 'C++' },
  { value: 'java', label: 'Java' },
  { value: 'python3', label: 'Python3' },
  { value: 'python', label: 'Python' },
  { value: 'javascript', label: 'JavaScript' },
  { value: 'typescript', label: 'TypeScript' },
  { value: 'csharp', label: 'C#' },
  { value: 'c', label: 'C' },
  { value: 'go', label: 'Go' },
  { value: 'kotlin', label: 'Kotlin' },
  { value: 'swift', label: 'Swift' },
  { value: 'rust', label: 'Rust' },
  { value: 'ruby', label: 'Ruby' },
  { value: 'php', label: 'PHP' },
  { value: 'dart', label: 'Dart' },
  { value: 'scala', label: 'Scala' },
  { value: 'elixir', label: 'Elixir' },
  { value: 'erlang', label: 'Erlang' },
  { value: 'racket', label: 'Racket' },
  { value: 'cangjie', label: '仓颉' },
];

export const SQL_LANGS: OjLangOption[] = [
  { value: 'mysql', label: 'MySQL' },
  { value: 'mssql', label: 'MS SQL Server' },
  { value: 'postgresql', label: 'PostgreSQL' },
  { value: 'oracle', label: 'Oracle' },
  { value: 'pandas', label: 'Pandas' },
  { value: 'sql', label: 'SQL' },
];

export const ALL_LANGS: OjLangOption[] = [...CODING_LANGS, ...SQL_LANGS];

export function langLabel(lang: string): string {
  const hit = ALL_LANGS.find((item) => item.value === lang);
  return hit ? hit.label : lang;
}

export function langsByType(problemType: string): OjLangOption[] {
  return problemType === 'sql' ? SQL_LANGS : CODING_LANGS;
}

export function defaultStarter(lang: string): string {
  switch (lang) {
    case 'java':
      return 'class Solution {\n    \n}';
    case 'cpp':
      return 'class Solution {\npublic:\n    \n};';
    case 'python3':
    case 'python':
      return 'class Solution:\n    def solve(self):\n        \n';
    case 'javascript':
      return '/**\n * @return\n */\nvar solve = function() {\n    \n};';
    case 'typescript':
      return 'function solve(): void {\n    \n};';
    case 'csharp':
      return 'public class Solution {\n    \n}';
    case 'go':
      return 'func solve() {\n    \n}';
    case 'kotlin':
    case 'swift':
      return 'class Solution {\n    \n}';
    case 'rust':
      return 'impl Solution {\n    \n}';
    case 'mssql':
      return '/* Write your T-SQL query statement below */\nSELECT\n    \nFROM ';
    case 'pandas':
      return 'import pandas as pd\n\ndef solve(df: pd.DataFrame) -> pd.DataFrame:\n    \n';
    case 'mysql':
    case 'sql':
    case 'postgresql':
    case 'oracle':
      return 'SELECT\n    \nFROM ';
    default:
      return '';
  }
}

export interface OjTemplateFormItem {
  id?: string;
  lang: string;
  starterCode: string;
  isDefault: number;
}

export function defaultTemplates(problemType: string): OjTemplateFormItem[] {
  if (problemType === 'sql') {
    return [{ lang: 'mysql', starterCode: defaultStarter('mysql'), isDefault: 1 }];
  }
  return [{ lang: 'java', starterCode: defaultStarter('java'), isDefault: 1 }];
}

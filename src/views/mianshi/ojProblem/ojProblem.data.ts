import { BasicColumn, FormSchema } from '/@/components/Table';

export const columns: BasicColumn[] = [
  { title: '题号', dataIndex: 'problemNo', width: 80 },
  { title: '标题', dataIndex: 'title', width: 220 },
  { title: '类型', dataIndex: 'problemType', width: 90 },
  { title: '难度', dataIndex: 'difficulty', width: 80 },
  { title: '频次', dataIndex: 'frequencyTag', width: 110 },
  { title: '通过率', dataIndex: 'passRate', width: 80 },
  { title: '状态', dataIndex: 'status', width: 70 },
];

export const searchFormSchema: FormSchema[] = [
  { field: 'title', label: '标题', component: 'Input', colProps: { span: 6 } },
  { field: 'problemType', label: '类型', component: 'Input', colProps: { span: 6 } },
  { field: 'difficulty', label: '难度', component: 'Input', colProps: { span: 6 } },
];

export const formSchema: FormSchema[] = [
  { label: '主键', field: 'id', component: 'Input', show: false },
  { field: 'problemNo', label: '题号', component: 'InputNumber', required: true },
  { field: 'title', label: '标题', component: 'Input', required: true },
  { field: 'slug', label: '短码', component: 'Input' },
  {
    field: 'problemType',
    label: '类型',
    component: 'Select',
    required: true,
    defaultValue: 'coding',
    helpMessage: '编程题可选 C++ / Java / Python3 等，SQL 题可选 MySQL / PostgreSQL / Pandas',
    componentProps: { options: [{ label: '编程题', value: 'coding' }, { label: 'SQL题', value: 'sql' }] },
  },
  {
    field: 'difficulty',
    label: '难度',
    component: 'Select',
    required: true,
    defaultValue: 'easy',
    componentProps: { options: [{ label: '简单', value: 'easy' }, { label: '中等', value: 'medium' }, { label: '困难', value: 'hard' }] },
  },
  { field: 'frequencyTag', label: '频次', component: 'Input' },
  {
    field: 'tags',
    label: '标签',
    component: 'Select',
    helpMessage: '输入后回车添加，App 列表上展示，如 数组、哈希表、SQL',
    componentProps: {
      mode: 'tags',
      placeholder: '输入后回车添加',
      tokenSeparators: [',', '，'],
      open: false,
    },
  },
  {
    field: 'content',
    label: '题面',
    component: 'JMarkdownEditor',
    helpMessage: '支持 Markdown，工具栏可插入图片、代码块、表格',
    colProps: { span: 24 },
    componentProps: { height: 320 },
  },
  { field: 'constraints', label: '限制', component: 'InputTextArea', componentProps: { rows: 3 } },
  { field: 'hint', label: '提示', component: 'InputTextArea', componentProps: { rows: 2 } },
  { field: 'timeLimitMs', label: '时限ms', component: 'InputNumber' },
  { field: 'memoryLimitMb', label: '内存MB', component: 'InputNumber' },
  { field: 'hot', label: '热门', component: 'InputNumber' },
  { field: 'status', label: '状态', component: 'InputNumber', defaultValue: 1 },
];

import { BasicColumn, FormSchema } from '/@/components/Table';

export const columns: BasicColumn[] = [
  {
    title: '会话ID',
    dataIndex: 'sessionId',
    width: 180,
  },
  {
    title: '综合分',
    dataIndex: 'score',
    width: 80,
  },
  {
    title: '正确性',
    dataIndex: 'accuracy',
    width: 80,
  },
  {
    title: '深度',
    dataIndex: 'depth',
    width: 70,
  },
  {
    title: '表达',
    dataIndex: 'expression',
    width: 70,
  },
  {
    title: '评语',
    dataIndex: 'summary',
    width: 280,
  },
];

export const searchFormSchema: FormSchema[] = [
  {
    field: 'sessionId',
    label: '会话ID',
    component: 'Input',
    colProps: { span: 6 },
  },
];

export const formSchema: FormSchema[] = [
  {
    label: '主键',
    field: 'id',
    component: 'Input',
    show: false,
  },
  {
    field: 'sessionId',
    label: '会话ID',
    component: 'Input',
    required: true,
  },
  {
    field: 'score',
    label: '综合分',
    component: 'InputNumber',
  },
  {
    field: 'accuracy',
    label: '正确性',
    component: 'InputNumber',
  },
  {
    field: 'depth',
    label: '深度',
    component: 'InputNumber',
  },
  {
    field: 'expression',
    label: '表达',
    component: 'InputNumber',
  },
  {
    field: 'advantages',
    label: '优势',
    component: 'InputTextArea',
    componentProps: { rows: 5 },
  },
  {
    field: 'problems',
    label: '待提升',
    component: 'InputTextArea',
    componentProps: { rows: 5 },
  },
  {
    field: 'suggestions',
    label: '建议',
    component: 'InputTextArea',
    componentProps: { rows: 5 },
  },
  {
    field: 'summary',
    label: '评语',
    component: 'InputTextArea',
    componentProps: { rows: 5 },
  },
];

import { h } from 'vue';
import { Tag } from 'ant-design-vue';
import { BasicColumn, FormSchema } from '/@/components/Table';

export const REPORT_TYPES = [
  { label: '答案有误', value: '答案有误' },
  { label: '题干不清', value: '题干不清' },
  { label: '内容过时', value: '内容过时' },
  { label: '错别字', value: '错别字' },
  { label: '其他', value: '其他' },
];

function statusText(status: unknown): string {
  const n = Number(status);
  if (n === 1) {
    return '已处理';
  }
  if (n === 2) {
    return '已忽略';
  }
  return '待处理';
}

function statusColor(status: unknown): string {
  const n = Number(status);
  if (n === 1) {
    return 'green';
  }
  if (n === 2) {
    return 'default';
  }
  return 'orange';
}

export const columns: BasicColumn[] = [
  { title: '题目', dataIndex: 'questionTitle', ellipsis: true },
  { title: '题目ID', dataIndex: 'questionId', width: 160 },
  { title: '类型', dataIndex: 'reportType', width: 110 },
  { title: '说明', dataIndex: 'content', ellipsis: true },
  { title: '用户', dataIndex: 'username', width: 120 },
  { title: '联系方式', dataIndex: 'contact', width: 120 },
  {
    title: '状态',
    dataIndex: 'status',
    width: 90,
    align: 'center',
    customRender: ({ text }) => h(Tag, { color: statusColor(text) }, () => statusText(text)),
  },
  { title: '提交时间', dataIndex: 'createTime', width: 170 },
];

export const searchFormSchema: FormSchema[] = [
  {
    field: 'questionTitle',
    label: '题目',
    component: 'Input',
    colProps: { span: 6 },
  },
  {
    field: 'reportType',
    label: '类型',
    component: 'Select',
    colProps: { span: 6 },
    componentProps: {
      options: REPORT_TYPES,
      allowClear: true,
    },
  },
  {
    field: 'status',
    label: '状态',
    component: 'Select',
    colProps: { span: 6 },
    componentProps: {
      options: [
        { label: '待处理', value: 0 },
        { label: '已处理', value: 1 },
        { label: '已忽略', value: 2 },
      ],
      allowClear: true,
    },
  },
  {
    field: 'username',
    label: '用户名',
    component: 'Input',
    colProps: { span: 6 },
  },
];

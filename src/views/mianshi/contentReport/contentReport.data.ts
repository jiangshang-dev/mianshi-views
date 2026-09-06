import { h } from 'vue';
import { Tag } from 'ant-design-vue';
import { BasicColumn, FormSchema } from '/@/components/Table';

export const TARGET_TYPES = [
  { label: '广场主帖', value: 'FORUM_POST' },
  { label: '广场评论', value: 'FORUM_REPLY' },
  { label: '专栏文章', value: 'BLOG_ARTICLE' },
  { label: '专栏评论', value: 'BLOG_COMMENT' },
  { label: '题目评论', value: 'QUESTION_COMMENT' },
];

export const REPORT_TYPES = [
  { label: '垃圾广告', value: '垃圾广告' },
  { label: '色情低俗', value: '色情低俗' },
  { label: '辱骂攻击', value: '辱骂攻击' },
  { label: '违法违规', value: '违法违规' },
  { label: '其他', value: '其他' },
];

export function targetTypeLabel(type: unknown): string {
  const hit = TARGET_TYPES.find((item) => item.value === type);
  return hit?.label || String(type || '-');
}

export function statusText(status: unknown): string {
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
  {
    title: '对象',
    dataIndex: 'targetType',
    width: 110,
    customRender: ({ text }) => targetTypeLabel(text),
  },
  { title: '标题/摘要', dataIndex: 'targetTitle', ellipsis: true },
  { title: '原因', dataIndex: 'reportType', width: 110 },
  { title: '说明', dataIndex: 'content', ellipsis: true },
  { title: '举报人', dataIndex: 'username', width: 120 },
  { title: 'IP', dataIndex: 'ipAddress', width: 140 },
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
    field: 'targetType',
    label: '对象',
    component: 'Select',
    colProps: { span: 6 },
    componentProps: { options: TARGET_TYPES, allowClear: true },
  },
  {
    field: 'reportType',
    label: '原因',
    component: 'Select',
    colProps: { span: 6 },
    componentProps: { options: REPORT_TYPES, allowClear: true },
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
    field: 'targetTitle',
    label: '标题',
    component: 'Input',
    colProps: { span: 6 },
  },
];

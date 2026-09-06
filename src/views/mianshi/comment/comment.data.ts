import { h } from 'vue';
import { Tag } from 'ant-design-vue';
import { BasicColumn, FormSchema } from '/@/components/Table';

export const columns: BasicColumn[] = [
  {
    title: '内容',
    dataIndex: 'content',
    ellipsis: true,
    width: 300,
    customRender: ({ text, record }) => {
      const replyTo = record.replyToNickname;
      if (replyTo) {
        return `回复 @${replyTo}：${text || ''}`;
      }
      return text || '';
    },
  },
  {
    title: '层级',
    dataIndex: 'parentId',
    width: 88,
    align: 'center',
    customRender: ({ record }) => {
      const root = !record.parentId || record.parentId === record.id || record.id === record.rootId;
      return h(Tag, { color: root ? 'blue' : 'default' }, () => (root ? '主评' : '回复'));
    },
  },
  { title: '昵称', dataIndex: 'nickname', width: 120 },
  { title: 'IP', dataIndex: 'ipAddress', width: 140 },
  {
    title: '回复数',
    dataIndex: 'replyCount',
    width: 80,
    align: 'center',
    customRender: ({ text }) => text || 0,
  },
  {
    title: '状态',
    dataIndex: 'status',
    width: 100,
    align: 'center',
    customRender: ({ text }) => {
      const ok = Number(text) === 1;
      return h(Tag, { color: ok ? 'green' : 'red' }, () => (ok ? '公开' : '审核未过'));
    },
  },
  { title: '赞', dataIndex: 'likeCount', width: 64, align: 'center' },
  { title: '踩', dataIndex: 'dislikeCount', width: 64, align: 'center' },
  { title: '题目ID', dataIndex: 'questionId', width: 160 },
  { title: '时间', dataIndex: 'createTime', width: 170 },
];

export const searchFormSchema: FormSchema[] = [
  {
    field: 'questionId',
    label: '题目ID',
    component: 'Input',
    colProps: { span: 6 },
  },
  {
    field: 'userId',
    label: '用户ID',
    component: 'Input',
    colProps: { span: 6 },
  },
  {
    field: 'status',
    label: '状态',
    component: 'Select',
    colProps: { span: 6 },
    componentProps: {
      options: [
        { label: '公开', value: 1 },
        { label: '审核未过', value: 0 },
      ],
      allowClear: true,
    },
  },
];

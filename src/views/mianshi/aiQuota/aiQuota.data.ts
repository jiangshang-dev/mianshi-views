import { BasicColumn, FormSchema } from '/@/components/Table';

export const columns: BasicColumn[] = [
  { title: '场景', dataIndex: 'scene', width: 140 },
  { title: '周期', dataIndex: 'periodType', width: 80 },
  { title: '免费次数', dataIndex: 'freeQuota', width: 100 },
  { title: '会员次数', dataIndex: 'memberQuota', width: 100 },
  {
    title: '状态',
    dataIndex: 'status',
    width: 70,
    customRender: ({ text }) => (text === 1 || text === '1' ? '启用' : '停用'),
  },
];

export const searchFormSchema: FormSchema[] = [
  { field: 'scene', label: '场景', component: 'Input', colProps: { span: 6 } },
];

export const formSchema: FormSchema[] = [
  { label: '主键', field: 'id', component: 'Input', show: false },
  {
    field: 'scene',
    label: '场景',
    component: 'Select',
    required: true,
    componentProps: {
      options: [
        { label: '题目 AI', value: 'question_ai' },
        { label: '面试 AI', value: 'interview_ai' },
        { label: 'AI辅助面试', value: 'listen_ai' },
      ],
    },
  },
  {
    field: 'periodType',
    label: '周期',
    component: 'Select',
    defaultValue: 'day',
    componentProps: { options: [{ label: '自然日', value: 'day' }, { label: '自然月', value: 'month' }] },
  },
  { field: 'freeQuota', label: '免费次数', component: 'InputNumber', defaultValue: 0, helpMessage: '0 表示必须开通会员' },
  { field: 'memberQuota', label: '会员次数', component: 'InputNumber', defaultValue: -1, helpMessage: '-1 表示不限' },
  {
    field: 'status',
    label: '状态',
    component: 'Select',
    defaultValue: 1,
    componentProps: { options: [{ label: '启用', value: 1 }, { label: '停用', value: 0 }] },
  },
];

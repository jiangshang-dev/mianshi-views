import { BasicColumn, FormSchema } from '/@/components/Table';

export const columns: BasicColumn[] = [
  {
    title: '用户名',
    dataIndex: 'username',
    width: 160,
  },
  {
    title: '题目ID',
    dataIndex: 'questionId',
    width: 160,
  },
  {
    title: '掌握度',
    dataIndex: 'mastery',
    width: 90,
  },
  {
    title: '学习次数',
    dataIndex: 'studyCount',
    width: 90,
  },
  {
    title: '最后学习',
    dataIndex: 'lastStudiedTime',
    width: 170,
  },
];

export const searchFormSchema: FormSchema[] = [
  {
    field: 'username',
    label: '用户名',
    component: 'Input',
    colProps: { span: 6 },
  },
  {
    field: 'questionId',
    label: '题目ID',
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
    field: 'userId',
    label: '用户ID',
    component: 'Input',
    required: true,
  },
  {
    field: 'questionId',
    label: '题目ID',
    component: 'Input',
    required: true,
  },
  {
    field: 'mastery',
    label: '掌握度',
    component: 'InputNumber',
  },
  {
    field: 'studyCount',
    label: '学习次数',
    component: 'InputNumber',
  },
];

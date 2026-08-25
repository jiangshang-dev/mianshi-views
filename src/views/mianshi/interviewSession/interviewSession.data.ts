import { BasicColumn, FormSchema } from '/@/components/Table';

export const columns: BasicColumn[] = [
  {
    title: '用户名',
    dataIndex: 'username',
    width: 140,
  },
  {
    title: '岗位',
    dataIndex: 'role',
    width: 120,
  },
  {
    title: '经验',
    dataIndex: 'level',
    width: 100,
  },
  {
    title: '难度',
    dataIndex: 'difficulty',
    width: 80,
  },
  {
    title: '状态',
    dataIndex: 'status',
    width: 100,
    customRender: ({ text }) => (text === 1 || text === '1' ? '启用' : '禁用'),
  },
  {
    title: '已答题',
    dataIndex: 'questionCount',
    width: 80,
  },
  {
    title: '开始时间',
    dataIndex: 'startedAt',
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
    field: 'role',
    label: '岗位',
    component: 'Input',
    colProps: { span: 6 },
  },
  {
    field: 'status',
    label: '状态',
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
    field: 'resumeId',
    label: '简历ID',
    component: 'Input',
  },
  {
    field: 'role',
    label: '岗位',
    component: 'Input',
    required: true,
  },
  {
    field: 'level',
    label: '经验',
    component: 'Input',
    required: true,
  },
  {
    field: 'difficulty',
    label: '难度',
    component: 'Input',
    required: true,
  },
  {
    field: 'chatMode',
    label: '模式',
    component: 'Input',
    helpMessage: 'text/voice',
  },
  {
    field: 'status',
    label: '状态',
    component: 'Input',
    helpMessage: 'ongoing/finished/cancelled',
  },
  {
    field: 'questionCount',
    label: '已答题数',
    component: 'InputNumber',
  },
];

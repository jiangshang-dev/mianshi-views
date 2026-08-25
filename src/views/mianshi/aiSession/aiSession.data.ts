import { BasicColumn, FormSchema } from '/@/components/Table';

export const columns: BasicColumn[] = [
  {
    title: '类型',
    dataIndex: 'scene',
    width: 100,
  },
  {
    title: '用户',
    dataIndex: 'username',
    width: 140,
  },
  {
    title: '用户ID',
    dataIndex: 'userId',
    width: 180,
  },
  {
    title: '标题',
    dataIndex: 'questionTitle',
    width: 260,
  },
  {
    title: '题目/场景ID',
    dataIndex: 'questionId',
    width: 140,
  },
  {
    title: '开始时间',
    dataIndex: 'createTime',
    width: 170,
  },
  {
    title: '最近提问',
    dataIndex: 'updateTime',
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
    field: 'userId',
    label: '用户ID',
    component: 'Input',
    colProps: { span: 6 },
  },
  {
    field: 'scene',
    label: '类型',
    component: 'Select',
    colProps: { span: 6 },
    componentProps: {
      options: [
        { label: 'AI问答', value: 'chat' },
        { label: 'AI面试', value: 'interview' },
      ],
    },
  },
  {
    field: 'questionTitle',
    label: '标题',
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
  },
  {
    field: 'questionId',
    label: '题目ID',
    component: 'Input',
    required: true,
  },
  {
    field: 'questionTitle',
    label: '题目标题',
    component: 'Input',
  },
];

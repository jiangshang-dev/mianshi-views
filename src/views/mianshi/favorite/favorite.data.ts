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
    title: '标题',
    dataIndex: 'questionTitle',
    width: 280,
  },
  {
    title: '收藏时间',
    dataIndex: 'createTime',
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
    field: 'questionTitle',
    label: '题目标题',
    component: 'Input',
  },
];

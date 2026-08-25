import { BasicColumn, FormSchema } from '/@/components/Table';

export const columns: BasicColumn[] = [
  {
    title: '用户名',
    dataIndex: 'username',
    width: 160,
  },
  {
    title: '知识点',
    dataIndex: 'topicName',
    width: 160,
  },
  {
    title: '题目ID',
    dataIndex: 'questionId',
    width: 140,
  },
  {
    title: '薄弱分',
    dataIndex: 'score',
    width: 80,
  },
  {
    title: '来源',
    dataIndex: 'sourceType',
    width: 100,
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
    field: 'topicName',
    label: '知识点',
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
    field: 'topicName',
    label: '知识点',
    component: 'Input',
    required: true,
  },
  {
    field: 'questionId',
    label: '题目ID',
    component: 'Input',
  },
  {
    field: 'score',
    label: '薄弱分',
    component: 'InputNumber',
  },
  {
    field: 'sourceType',
    label: '来源',
    component: 'Input',
    helpMessage: 'study/interview',
  },
];

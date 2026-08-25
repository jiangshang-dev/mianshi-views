import { BasicColumn, FormSchema } from '/@/components/Table';

export const columns: BasicColumn[] = [
  {
    title: '用户名',
    dataIndex: 'username',
    width: 160,
  },
  {
    title: '日期',
    dataIndex: 'studyDate',
    width: 120,
  },
  {
    title: '刷题数',
    dataIndex: 'questionCount',
    width: 90,
  },
  {
    title: '分钟',
    dataIndex: 'minutes',
    width: 80,
  },
  {
    title: '新掌握',
    dataIndex: 'masteredCount',
    width: 90,
  },
  {
    title: '待复习',
    dataIndex: 'toReviewCount',
    width: 90,
  },
];

export const searchFormSchema: FormSchema[] = [
  {
    field: 'username',
    label: '用户名',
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
    field: 'studyDate',
    label: '学习日期',
    component: 'DatePicker',
    required: true,
    componentProps: { valueFormat: 'YYYY-MM-DD' },
  },
  {
    field: 'questionCount',
    label: '刷题数',
    component: 'InputNumber',
  },
  {
    field: 'minutes',
    label: '分钟',
    component: 'InputNumber',
  },
  {
    field: 'masteredCount',
    label: '新掌握',
    component: 'InputNumber',
  },
  {
    field: 'toReviewCount',
    label: '待复习',
    component: 'InputNumber',
  },
];

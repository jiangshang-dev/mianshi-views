import { BasicColumn, FormSchema } from '/@/components/Table';

export const columns: BasicColumn[] = [
  {
    title: '用户名',
    dataIndex: 'username',
    width: 180,
  },
  {
    title: '打卡日期',
    dataIndex: 'checkinDate',
    width: 140,
  },
  {
    title: '连续天数',
    dataIndex: 'streakCount',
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
    field: 'checkinDate',
    label: '打卡日期',
    component: 'DatePicker',
    required: true,
    componentProps: { valueFormat: 'YYYY-MM-DD' },
  },
  {
    field: 'streakCount',
    label: '连续天数',
    component: 'InputNumber',
  },
];

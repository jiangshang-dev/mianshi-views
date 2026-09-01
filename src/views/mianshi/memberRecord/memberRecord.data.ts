import { BasicColumn, FormSchema } from '/@/components/Table';

export const columns: BasicColumn[] = [
  { title: '用户ID', dataIndex: 'userId', width: 140 },
  { title: '套餐', dataIndex: 'planCode', width: 100 },
  { title: '来源', dataIndex: 'source', width: 110 },
  { title: '开始', dataIndex: 'startTime', width: 170 },
  { title: '结束', dataIndex: 'endTime', width: 170 },
  { title: '备注', dataIndex: 'remark', width: 200 },
];

export const searchFormSchema: FormSchema[] = [
  { field: 'userId', label: '用户ID', component: 'Input', colProps: { span: 6 } },
  { field: 'planCode', label: '套餐', component: 'Input', colProps: { span: 6 } },
];

export const giftFormSchema: FormSchema[] = [
  { field: 'userId', label: '用户ID', component: 'InputNumber', required: true },
  { field: 'planCode', label: '套餐编码', component: 'Input', required: true, helpMessage: '如 month / quarter / year / lifetime' },
  { field: 'remark', label: '备注', component: 'Input' },
];

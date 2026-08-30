import { BasicColumn, FormSchema } from '/@/components/Table';

export const columns: BasicColumn[] = [
  { title: '用户ID', dataIndex: 'userId', width: 160 },
  { title: '日期', dataIndex: 'statDate', width: 120 },
  { title: '通过', dataIndex: 'solvedCount', width: 80 },
  { title: '提交', dataIndex: 'submitCount', width: 80 },
  { title: '分钟', dataIndex: 'minutes', width: 80 },
];

export const searchFormSchema: FormSchema[] = [
  { field: 'userId', label: '用户ID', component: 'Input', colProps: { span: 6 } },
];

export const formSchema: FormSchema[] = [
  { label: '主键', field: 'id', component: 'Input', show: false },
  { field: 'userId', label: '用户ID', component: 'Input', required: false },
  { field: 'statDate', label: '日期', component: 'Input', required: false },
  { field: 'solvedCount', label: '通过', component: 'Input', required: false },
  { field: 'submitCount', label: '提交', component: 'Input', required: false },
  { field: 'minutes', label: '分钟', component: 'Input', required: false },
];

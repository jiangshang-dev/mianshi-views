import { BasicColumn, FormSchema } from '/@/components/Table';

export const columns: BasicColumn[] = [
  { title: '提交ID', dataIndex: 'submissionId', width: 180 },
  { title: '用户ID', dataIndex: 'userId', width: 160 },
  { title: '总评', dataIndex: 'summary', width: 280 },
];

export const searchFormSchema: FormSchema[] = [
  { field: 'userId', label: '用户ID', component: 'Input', colProps: { span: 6 } },
];

export const formSchema: FormSchema[] = [
  { label: '主键', field: 'id', component: 'Input', show: false },
  { field: 'submissionId', label: '提交ID', component: 'Input', required: false },
  { field: 'userId', label: '用户ID', component: 'Input', required: false },
  { field: 'summary', label: '总评', component: 'InputTextArea', required: false, componentProps: { rows: 6 } },
];

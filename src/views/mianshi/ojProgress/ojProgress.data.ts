import { BasicColumn, FormSchema } from '/@/components/Table';

export const columns: BasicColumn[] = [
  { title: '用户ID', dataIndex: 'userId', width: 160 },
  { title: '题目ID', dataIndex: 'problemId', width: 180 },
  { title: '状态', dataIndex: 'status', width: 100 },
  { title: '提交', dataIndex: 'submitCount', width: 80 },
  { title: '通过', dataIndex: 'acceptCount', width: 80 },
];

export const searchFormSchema: FormSchema[] = [
  { field: 'userId', label: '用户ID', component: 'Input', colProps: { span: 6 } },
  { field: 'status', label: '状态', component: 'Input', colProps: { span: 6 } },
];

export const formSchema: FormSchema[] = [
  { label: '主键', field: 'id', component: 'Input', show: false },
  { field: 'userId', label: '用户ID', component: 'Input', required: false },
  { field: 'problemId', label: '题目ID', component: 'Input', required: true },
  { field: 'status', label: '状态', component: 'Input', required: false },
  { field: 'submitCount', label: '提交', component: 'Input', required: false },
  { field: 'acceptCount', label: '通过', component: 'Input', required: false },
];

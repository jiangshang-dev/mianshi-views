import { BasicColumn, FormSchema } from '/@/components/Table';

export const columns: BasicColumn[] = [
  { title: '用户ID', dataIndex: 'userId', width: 160 },
  { title: '标题', dataIndex: 'problemTitle', width: 180 },
  { title: '语言', dataIndex: 'lang', width: 80 },
  { title: '状态', dataIndex: 'status', width: 120 },
  { title: '耗时', dataIndex: 'runtimeMs', width: 80 },
  { title: '内存', dataIndex: 'memoryKb', width: 90 },
];

export const searchFormSchema: FormSchema[] = [
  { field: 'userId', label: '用户ID', component: 'Input', colProps: { span: 6 } },
  { field: 'status', label: '状态', component: 'Input', colProps: { span: 6 } },
];

export const formSchema: FormSchema[] = [
  { label: '主键', field: 'id', component: 'Input', show: false },
  { field: 'userId', label: '用户ID', component: 'Input', required: false },
  { field: 'problemTitle', label: '标题', component: 'Input', required: false },
  { field: 'lang', label: '语言', component: 'Input', required: false },
  { field: 'status', label: '状态', component: 'Input', required: false },
  { field: 'runtimeMs', label: '耗时', component: 'Input', required: false },
  { field: 'memoryKb', label: '内存', component: 'Input', required: false },
];

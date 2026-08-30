import { BasicColumn, FormSchema } from '/@/components/Table';

export const columns: BasicColumn[] = [
  { title: '题目ID', dataIndex: 'problemId', width: 180 },
  { title: '标题', dataIndex: 'title', width: 220 },
  { title: '语言', dataIndex: 'lang', width: 90 },
  { title: '官方', dataIndex: 'isOfficial', width: 80 },
];

export const searchFormSchema: FormSchema[] = [
  { field: 'problemId', label: '题目ID', component: 'Input', colProps: { span: 6 } },
  { field: 'title', label: '标题', component: 'Input', colProps: { span: 6 } },
];

export const formSchema: FormSchema[] = [
  { label: '主键', field: 'id', component: 'Input', show: false },
  { field: 'problemId', label: '题目ID', component: 'Input', required: true },
  { field: 'title', label: '标题', component: 'Input', required: true },
  { field: 'lang', label: '语言', component: 'Input', required: false },
  { field: 'isOfficial', label: '官方', component: 'Input', required: false },
];

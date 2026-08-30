import { BasicColumn, FormSchema } from '/@/components/Table';

export const columns: BasicColumn[] = [
  { title: '名称', dataIndex: 'name', width: 140 },
  { title: 'slug', dataIndex: 'slug', width: 120 },
  { title: '颜色', dataIndex: 'color', width: 100 },
  { title: '排序', dataIndex: 'orderNum', width: 80 },
  { title: '状态', dataIndex: 'status', width: 70 },
];

export const searchFormSchema: FormSchema[] = [
  { field: 'name', label: '名称', component: 'Input', colProps: { span: 6 } },
];

export const formSchema: FormSchema[] = [
  { label: '主键', field: 'id', component: 'Input', show: false },
  { field: 'name', label: '名称', component: 'Input', required: true },
  { field: 'slug', label: 'slug', component: 'Input', required: false },
  { field: 'color', label: '颜色', component: 'Input', required: false },
  { field: 'orderNum', label: '排序', component: 'Input', required: false },
  { field: 'status', label: '状态', component: 'Input', required: false },
];

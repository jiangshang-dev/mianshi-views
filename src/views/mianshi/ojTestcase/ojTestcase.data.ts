import { BasicColumn, FormSchema } from '/@/components/Table';

export const columns: BasicColumn[] = [
  { title: '题目ID', dataIndex: 'problemId', width: 180 },
  { title: '类型', dataIndex: 'caseType', width: 90 },
  { title: '输入', dataIndex: 'inputData', width: 220 },
  { title: '输出', dataIndex: 'outputData', width: 160 },
];

export const searchFormSchema: FormSchema[] = [
  { field: 'problemId', label: '题目ID', component: 'Input', colProps: { span: 6 } },
  { field: 'caseType', label: '类型', component: 'Input', colProps: { span: 6 } },
];

export const formSchema: FormSchema[] = [
  { label: '主键', field: 'id', component: 'Input', show: false },
  { field: 'problemId', label: '题目ID', component: 'Input', required: true },
  { field: 'caseType', label: '类型', component: 'Input', required: false },
  { field: 'inputData', label: '输入', component: 'InputTextArea', required: false, componentProps: { rows: 6 } },
  { field: 'outputData', label: '输出', component: 'InputTextArea', required: false, componentProps: { rows: 6 } },
];

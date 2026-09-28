import { BasicColumn, FormSchema } from '/@/components/Table';

export const columns: BasicColumn[] = [
  { title: '用户', dataIndex: 'userId', width: 160 },
  { title: '序号', dataIndex: 'seq', width: 70 },
  { title: '面试官原话', dataIndex: 'questionText', width: 280 },
  { title: '你可以这样说', dataIndex: 'answerText', width: 320 },
  { title: '来源', dataIndex: 'source', width: 80 },
  { title: '状态', dataIndex: 'status', width: 80 },
  { title: '耗时ms', dataIndex: 'latencyMs', width: 90 },
  { title: '时间', dataIndex: 'createTime', width: 170 },
];

export const searchFormSchema: FormSchema[] = [
  { field: 'userId', label: '用户ID', component: 'Input', colProps: { span: 6 } },
  { field: 'status', label: '状态', component: 'Input', colProps: { span: 6 } },
  { field: 'source', label: '来源', component: 'Input', colProps: { span: 6 } },
];

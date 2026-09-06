import { BasicColumn, FormSchema } from '/@/components/Table';

export const columns: BasicColumn[] = [
  { title: '内容', dataIndex: 'content', width: 280 },
  { title: '作者', dataIndex: 'nickname', width: 120 },
  { title: 'IP', dataIndex: 'ipAddress', width: 140 },
  { title: '文章', dataIndex: 'articleTitle', width: 180 },
  { title: '点赞', dataIndex: 'likeCount', width: 70 },
  {
    title: '状态',
    dataIndex: 'status',
    width: 110,
    customRender: ({ text }) => {
      if (text === 1 || text === '1') {
        return '公开';
      }
      if (text === 2 || text === '2') {
        return '审核中';
      }
      return '已拒绝';
    },
  },
];

export const searchFormSchema: FormSchema[] = [
  { field: 'content', label: '内容', component: 'Input', colProps: { span: 6 } },
  { field: 'articleId', label: '文章ID', component: 'Input', colProps: { span: 6 } },
];

export const formSchema: FormSchema[] = [
  { field: 'id', label: '主键', component: 'Input', show: false },
  { field: 'nickname', label: '作者', component: 'Input', dynamicDisabled: true },
  { field: 'ipAddress', label: 'IP', component: 'Input', dynamicDisabled: true },
  { field: 'articleTitle', label: '文章', component: 'Input', dynamicDisabled: true },
  { field: 'content', label: '内容', component: 'InputTextArea', componentProps: { rows: 6 }, dynamicDisabled: true },
  {
    field: 'status',
    label: '状态',
    component: 'Select',
    componentProps: { options: [{ label: '公开', value: 1 }, { label: '仅自己可见', value: 0 }] },
  },
  { field: 'rejectReason', label: '审核原因', component: 'Input' },
];

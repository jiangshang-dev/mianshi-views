import { BasicColumn, FormSchema } from '/@/components/Table';

export const columns: BasicColumn[] = [
  { title: '内容', dataIndex: 'content', width: 280 },
  { title: '作者', dataIndex: 'nickname', width: 120 },
  { title: 'IP', dataIndex: 'ipAddress', width: 140 },
  { title: '主帖ID', dataIndex: 'postId', width: 180 },
  { title: '点赞', dataIndex: 'likeCount', width: 70 },
  {
    title: '状态',
    dataIndex: 'status',
    width: 110,
    customRender: ({ text }) => {
      const n = Number(text);
      if (n === 2) {
        return '审核中';
      }
      return n === 1 ? '公开' : '已拒绝';
    },
  },
];

export const searchFormSchema: FormSchema[] = [
  { field: 'content', label: '内容', component: 'Input', colProps: { span: 6 } },
  { field: 'postId', label: '主帖ID', component: 'Input', colProps: { span: 6 } },
];

export const formSchema: FormSchema[] = [
  { field: 'id', label: '主键', component: 'Input', show: false },
  { field: 'nickname', label: '作者', component: 'Input', dynamicDisabled: true },
  { field: 'ipAddress', label: 'IP', component: 'Input', dynamicDisabled: true },
  { field: 'content', label: '内容', component: 'InputTextArea', componentProps: { rows: 6 }, dynamicDisabled: true },
  { field: 'featured', label: '精华', component: 'JSwitch', componentProps: { options: [1, 0] } },
  {
    field: 'status',
    label: '状态',
    component: 'Select',
    componentProps: {
      options: [
        { label: '公开', value: 1 },
        { label: '审核中', value: 2 },
        { label: '已拒绝', value: 0 },
      ],
    },
  },
  { field: 'rejectReason', label: '审核原因', component: 'Input' },
];

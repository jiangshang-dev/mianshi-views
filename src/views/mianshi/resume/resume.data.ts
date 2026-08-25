import { BasicColumn, FormSchema } from '/@/components/Table';

export const columns: BasicColumn[] = [
  {
    title: '用户名',
    dataIndex: 'username',
    width: 160,
  },
  {
    title: '文件名',
    dataIndex: 'fileName',
    width: 180,
  },
  {
    title: '解析状态',
    dataIndex: 'parseStatus',
    width: 100,
  },
  {
    title: '当前',
    dataIndex: 'isCurrent',
    width: 70,
    customRender: ({ text }) => (text === 1 || text === '1' ? '是' : '否'),
  },
  {
    title: '预览',
    dataIndex: 'textPreview',
    width: 240,
  },
];

export const searchFormSchema: FormSchema[] = [
  {
    field: 'username',
    label: '用户名',
    component: 'Input',
    colProps: { span: 6 },
  },
  {
    field: 'fileName',
    label: '文件名',
    component: 'Input',
    colProps: { span: 6 },
  },
  {
    field: 'parseStatus',
    label: '解析状态',
    component: 'Input',
    colProps: { span: 6 },
  },
];

export const formSchema: FormSchema[] = [
  {
    label: '主键',
    field: 'id',
    component: 'Input',
    show: false,
  },
  {
    field: 'userId',
    label: '用户ID',
    component: 'Input',
    required: true,
  },
  {
    field: 'fileName',
    label: '文件名',
    component: 'Input',
    required: true,
  },
  {
    field: 'fileUrl',
    label: '文件路径',
    component: 'Input',
  },
  {
    field: 'parseStatus',
    label: '解析状态',
    component: 'Input',
    helpMessage: 'pending/done/failed',
  },
  {
    field: 'isCurrent',
    label: '当前简历',
    component: 'Select',
    componentProps: {
          options: [
            { label: '是', value: 1 },
            { label: '否', value: 0 },
          ],
        },
  },
  {
    field: 'textPreview',
    label: '预览摘要',
    component: 'InputTextArea',
    componentProps: { rows: 5 },
  },
  {
    field: 'textContent',
    label: '解析全文',
    component: 'InputTextArea',
    componentProps: { rows: 5 },
  },
  {
    field: 'parseError',
    label: '失败原因',
    component: 'Input',
  },
];

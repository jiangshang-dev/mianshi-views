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
    show: false,
  },
  {
    field: 'username',
    label: '用户名',
    component: 'Input',
    dynamicDisabled: true,
  },
  {
    field: 'fileName',
    label: '文件名',
    component: 'Input',
    show: false,
  },
  {
    field: 'fileUrl',
    label: '文件路径',
    component: 'JUpload',
    // 不整体禁用，保证可以点击文件名下载
    dynamicDisabled: false,
    componentProps: {
      maxCount: 1,
      disabled: true,
      download: true,
      buttonVisible: false,
      mover: false,
      returnUrl: false,
      bizPath: 'resume',
    },
  },
  {
    field: 'parseStatus',
    label: '解析状态',
    component: 'Input',
    dynamicDisabled: true,
    helpMessage: 'pending/done/failed',
  },
  {
    field: 'isCurrent',
    label: '当前简历',
    component: 'Select',
    dynamicDisabled: true,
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
    dynamicDisabled: true,
    componentProps: { rows: 5 },
  },
  {
    field: 'textContent',
    label: '解析全文',
    component: 'InputTextArea',
    dynamicDisabled: true,
    componentProps: { rows: 8 },
  },
  {
    field: 'parseError',
    label: '失败原因',
    component: 'Input',
    dynamicDisabled: true,
  },
];

import { BasicColumn, FormSchema } from '/@/components/Table';

export const columns: BasicColumn[] = [
  {
    title: '开始时间',
    dataIndex: 'startedAt',
    width: 170,
  },
  {
    title: '分区',
    dataIndex: 'groupName',
    width: 90,
  },
  {
    title: '分类',
    dataIndex: 'categoryName',
    width: 120,
  },
  {
    title: '素材',
    dataIndex: 'keyword',
    width: 140,
  },
  {
    title: '状态',
    dataIndex: 'status',
    width: 90,
    customRender: ({ text }) => {
      if (text === 'running') return '整理中';
      if (text === 'success') return '成功';
      if (text === 'fail') return '失败';
      return text || '-';
    },
  },
  {
    title: '产出',
    dataIndex: 'rawCount',
    width: 70,
  },
  {
    title: '入库',
    dataIndex: 'insertedCount',
    width: 70,
  },
  {
    title: '跳过',
    dataIndex: 'skippedCount',
    width: 70,
  },
  {
    title: '说明',
    dataIndex: 'message',
    ellipsis: true,
  },
];

export const searchFormSchema: FormSchema[] = [
  {
    field: 'categoryName',
    label: '分类',
    component: 'Input',
    colProps: { span: 6 },
  },
  {
    field: 'status',
    label: '状态',
    component: 'Select',
    colProps: { span: 6 },
    componentProps: {
      options: [
        { label: '整理中', value: 'running' },
        { label: '成功', value: 'success' },
        { label: '失败', value: 'fail' },
      ],
      allowClear: true,
    },
  },
];

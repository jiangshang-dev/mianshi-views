import { BasicColumn, FormSchema } from '/@/components/Table';

export const columns: BasicColumn[] = [
  {
    title: '岗位',
    dataIndex: 'role',
    width: 120,
  },
  {
    title: '经验',
    dataIndex: 'level',
    width: 100,
  },
  {
    title: '难度',
    dataIndex: 'difficulty',
    width: 80,
  },
  {
    title: '主题',
    dataIndex: 'topic',
    width: 120,
  },
  {
    title: '问题',
    dataIndex: 'question',
    width: 280,
  },
  {
    title: '排序',
    dataIndex: 'orderNum',
    width: 70,
  },
  {
    title: '状态',
    dataIndex: 'status',
    width: 70,
    customRender: ({ text }) => (text === 1 || text === '1' ? '启用' : '禁用'),
  },
];

export const searchFormSchema: FormSchema[] = [
  {
    field: 'role',
    label: '岗位',
    component: 'Input',
    colProps: { span: 6 },
  },
  {
    field: 'difficulty',
    label: '难度',
    component: 'Input',
    colProps: { span: 6 },
  },
  {
    field: 'topic',
    label: '主题',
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
    field: 'role',
    label: '岗位',
    component: 'Input',
    required: true,
    helpMessage: '如 Java 后端',
  },
  {
    field: 'level',
    label: '经验',
    component: 'Input',
    helpMessage: '如 1～3 年',
  },
  {
    field: 'difficulty',
    label: '难度',
    component: 'Input',
    helpMessage: '简单/中等/困难/大厂',
  },
  {
    field: 'topic',
    label: '主题',
    component: 'Input',
  },
  {
    field: 'question',
    label: '主问题',
    component: 'InputTextArea',
    required: true,
    componentProps: { rows: 5 },
  },
  {
    field: 'keywords',
    label: '关键词',
    component: 'Input',
    helpMessage: 'JSON 数组',
  },
  {
    field: 'followUp',
    label: '追问',
    component: 'InputTextArea',
    componentProps: { rows: 5 },
  },
  {
    field: 'orderNum',
    label: '排序',
    component: 'InputNumber',
  },
  {
    field: 'status',
    label: '状态',
    component: 'Select',
    componentProps: {
          options: [
            { label: '启用', value: 1 },
            { label: '禁用', value: 0 },
          ],
        },
  },
];

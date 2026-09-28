import { BasicColumn, FormSchema } from '/@/components/Table';

export const columns: BasicColumn[] = [
  {
    title: '类型',
    dataIndex: 'scene',
    width: 100,
  },
  {
    title: '昵称',
    dataIndex: 'username',
    width: 160,
  },
  {
    title: '标题',
    dataIndex: 'questionTitle',
    width: 260,
  },
  {
    title: '题目/场景',
    dataIndex: 'questionId',
    width: 200,
    customRender: ({ text, record }) => {
      if (text === 'interview') {
        return '模拟面试';
      }
      if (text === 'listen') {
        return 'AI辅助面试';
      }
      return record.questionTitle || 'AI问答';
    },
  },
  {
    title: '开始时间',
    dataIndex: 'createTime',
    width: 170,
  },
  {
    title: '最近提问',
    dataIndex: 'updateTime',
    width: 170,
  },
  {
    title: '登录设备',
    dataIndex: 'userDevice',
    width: 160,
  },
  {
    title: '登录IP',
    dataIndex: 'ipAddress',
    width: 140,
  },
];

export const searchFormSchema: FormSchema[] = [
  {
    field: 'username',
    label: '昵称',
    component: 'Input',
    colProps: { span: 6 },
  },
  {
    field: 'scene',
    label: '类型',
    component: 'Select',
    colProps: { span: 6 },
    componentProps: {
      options: [
        { label: 'AI问答', value: 'chat' },
        { label: 'AI面试', value: 'interview' },
        { label: 'AI辅助面试', value: 'listen' },
      ],
    },
  },
  {
    field: 'questionTitle',
    label: '标题',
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
  },
  {
    field: 'questionId',
    label: '题目ID',
    component: 'Input',
    required: true,
  },
  {
    field: 'questionTitle',
    label: '题目标题',
    component: 'Input',
  },
];

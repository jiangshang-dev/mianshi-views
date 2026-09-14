import { BasicColumn, FormSchema } from '/@/components/Table';

export const columns: BasicColumn[] = [
  { title: '用户', dataIndex: 'userNickname', width: 120 },
  { title: '来源', dataIndex: 'clientSource', width: 90 },
  { title: '设备', dataIndex: 'deviceInfo', width: 140, ellipsis: true },
  { title: '客户端IP', dataIndex: 'clientIp', width: 130 },
  {
    title: '状态',
    dataIndex: 'status',
    width: 90,
    customRender: ({ text }) => {
      const n = Number(text);
      if (n === 0) return '排队中';
      if (n === 1) return '进行中';
      if (n === 2) return '已关闭';
      return text;
    },
  },
  { title: '接待客服', dataIndex: 'agentName', width: 120 },
  { title: '未读', dataIndex: 'unreadAgent', width: 70 },
  { title: '最近消息', dataIndex: 'lastMsg', ellipsis: true },
  { title: '最近时间', dataIndex: 'lastMsgTime', width: 170 },
];

export const searchFormSchema: FormSchema[] = [
  {
    field: 'status',
    label: '状态',
    component: 'Select',
    componentProps: {
      options: [
        { label: '全部', value: undefined },
        { label: '排队中', value: 0 },
        { label: '进行中', value: 1 },
        { label: '已关闭', value: 2 },
      ],
      allowClear: true,
    },
    colProps: { span: 6 },
  },
];

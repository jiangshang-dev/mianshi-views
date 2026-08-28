import { BasicColumn, FormSchema } from '/@/components/Table';

export const columns: BasicColumn[] = [
  { title: '发送时间', dataIndex: 'createTime', width: 170 },
  { title: '标题', dataIndex: 'title', width: 180 },
  { title: '范围', dataIndex: 'targetType', width: 90 },
  { title: '指定用户', dataIndex: 'targetUserIds', width: 200, ellipsis: true },
  { title: '内容', dataIndex: 'content', ellipsis: true },
  { title: '发送人', dataIndex: 'createBy', width: 100 },
];

export const searchFormSchema: FormSchema[] = [
  {
    field: 'title',
    label: '标题',
    component: 'Input',
    colProps: { span: 6 },
  },
  {
    field: 'targetType',
    label: '范围',
    component: 'Select',
    colProps: { span: 6 },
    componentProps: {
      options: [
        { label: '全部用户', value: 'ALL' },
        { label: '指定用户', value: 'USERS' },
      ],
      allowClear: true,
    },
  },
];

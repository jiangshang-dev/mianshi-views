import { BasicColumn, FormSchema } from '/@/components/Table';

export const BIZ_TYPES = [
  { label: '商城兑换', value: 'mall_pay' },
  { label: '退回积分', value: 'mall_refund' },
  { label: '后台调账', value: 'admin_adjust' },
];

export const columns: BasicColumn[] = [
  { title: '用户昵称', dataIndex: 'nickname', width: 140 },
  {
    title: '变动',
    dataIndex: 'changeAmount',
    width: 90,
    customRender: ({ text }) => (Number(text) > 0 ? `+${text}` : text),
  },
  { title: '余额', dataIndex: 'balanceAfter', width: 90 },
  {
    title: '类型',
    dataIndex: 'bizType',
    width: 110,
    customRender: ({ text }) => BIZ_TYPES.find((item) => item.value === text)?.label || text,
  },
  { title: '关联单', dataIndex: 'bizId', width: 180 },
  { title: '备注', dataIndex: 'remark', width: 200 },
  { title: '时间', dataIndex: 'createTime', width: 170 },
];

export const searchFormSchema: FormSchema[] = [
  { field: 'userNickname', label: '用户昵称', component: 'Input', colProps: { span: 6 } },
  {
    field: 'bizType',
    label: '类型',
    component: 'Select',
    colProps: { span: 6 },
    componentProps: { options: BIZ_TYPES },
  },
];

export const adjustFormSchema: FormSchema[] = [
  { field: 'userId', label: '用户ID', component: 'InputNumber', required: true, componentProps: { precision: 0 } },
  {
    field: 'amount',
    label: '变动积分',
    component: 'InputNumber',
    required: true,
    helpMessage: '正数增加，负数扣减',
    componentProps: { precision: 0 },
  },
  { field: 'remark', label: '备注', component: 'Input' },
];

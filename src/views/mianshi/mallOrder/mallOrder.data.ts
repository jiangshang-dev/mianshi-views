import { BasicColumn, FormSchema } from '/@/components/Table';

export const GOODS_TYPES = [
  { label: '虚拟', value: 'virtual' },
  { label: '实物', value: 'physical' },
  { label: '网盘', value: 'pan' },
];

export const PAY_TYPES = [
  { label: '积分', value: 'points' },
  { label: '现金', value: 'cash' },
];

export const ORDER_STATUS = [
  { label: '待支付', value: 'pending_pay' },
  { label: '待发货', value: 'paid' },
  { label: '已发货', value: 'shipped' },
  { label: '已完成', value: 'received' },
  { label: '已取消', value: 'cancelled' },
];

export function fenToYuan(fen?: number | string | null): string {
  if (fen === undefined || fen === null || fen === '') {
    return '-';
  }
  return (Number(fen) / 100).toFixed(2);
}

export function statusLabel(status?: string): string {
  return ORDER_STATUS.find((item) => item.value === status)?.label || status || '-';
}

export const columns: BasicColumn[] = [
  { title: '订单号', dataIndex: 'orderNo', width: 190 },
  { title: '用户昵称', dataIndex: 'nickname', width: 140 },
  { title: '商品', dataIndex: 'productName', width: 160 },
  {
    title: '形态',
    dataIndex: 'goodsType',
    width: 70,
    customRender: ({ text }) => GOODS_TYPES.find((item) => item.value === text)?.label || text,
  },
  {
    title: '支付',
    dataIndex: 'payType',
    width: 70,
    customRender: ({ text }) => PAY_TYPES.find((item) => item.value === text)?.label || text,
  },
  { title: '数量', dataIndex: 'quantity', width: 60 },
  { title: '积分', dataIndex: 'pointsCost', width: 70 },
  {
    title: '实付(元)',
    dataIndex: 'payAmountFen',
    width: 90,
    customRender: ({ text }) => fenToYuan(text),
  },
  {
    title: '状态',
    dataIndex: 'status',
    width: 90,
    customRender: ({ text }) => statusLabel(text),
  },
  { title: '收货人', dataIndex: 'receiverName', width: 90 },
  { title: '物流单号', dataIndex: 'logisticsNo', width: 140 },
  { title: '网盘链接', dataIndex: 'panUrl', width: 200 },
  { title: '提取码', dataIndex: 'panCode', width: 90 },
  { title: '下单时间', dataIndex: 'createTime', width: 170 },
];

export const searchFormSchema: FormSchema[] = [
  { field: 'orderNo', label: '订单号', component: 'Input', colProps: { span: 6 } },
  { field: 'userNickname', label: '用户昵称', component: 'Input', colProps: { span: 6 } },
  { field: 'productName', label: '商品', component: 'Input', colProps: { span: 6 } },
  {
    field: 'status',
    label: '状态',
    component: 'Select',
    colProps: { span: 6 },
    componentProps: { options: ORDER_STATUS },
  },
];

export const shipFormSchema: FormSchema[] = [
  { field: 'logisticsCompany', label: '物流公司', component: 'Input', required: true },
  { field: 'logisticsNo', label: '物流单号', component: 'Input', required: true },
  { field: 'adminRemark', label: '备注', component: 'Input' },
];

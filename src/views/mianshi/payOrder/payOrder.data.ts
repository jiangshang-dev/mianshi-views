import { BasicColumn, FormSchema } from '/@/components/Table';

export const columns: BasicColumn[] = [
  { title: '订单号', dataIndex: 'orderNo', width: 200 },
  { title: '用户ID', dataIndex: 'userId', width: 140 },
  { title: '套餐', dataIndex: 'planCode', width: 100 },
  {
    title: '金额(元)',
    dataIndex: 'amountFen',
    width: 90,
    customRender: ({ text }) => (text == null ? '-' : (Number(text) / 100).toFixed(2)),
  },
  { title: '状态', dataIndex: 'status', width: 90 },
  { title: 'IAP商品', dataIndex: 'iapProductId', width: 140 },
  { title: '华为订单', dataIndex: 'iapOrderId', width: 180 },
  { title: '支付时间', dataIndex: 'paidTime', width: 170 },
];

export const searchFormSchema: FormSchema[] = [
  { field: 'orderNo', label: '订单号', component: 'Input', colProps: { span: 6 } },
  { field: 'userId', label: '用户ID', component: 'Input', colProps: { span: 6 } },
  { field: 'status', label: '状态', component: 'Input', colProps: { span: 6 } },
];

import { BasicColumn, FormSchema } from '/@/components/Table';

export const IAP_TYPES = [
  { label: '非续期订阅', value: 'nonrenew_sub' },
  { label: '非消耗（永久）', value: 'nonconsumable' },
  { label: '自动续期', value: 'auto_sub' },
];

const YUAN_INPUT = {
  min: 0,
  precision: 2,
  step: 1,
  addonAfter: '元',
};

export function fenToYuan(fen?: number | string | null): number | undefined {
  if (fen === undefined || fen === null || fen === '') {
    return undefined;
  }
  return Number((Number(fen) / 100).toFixed(2));
}

export function yuanToFen(yuan?: number | string | null): number | undefined {
  if (yuan === undefined || yuan === null || yuan === '') {
    return undefined;
  }
  return Math.round(Number(yuan) * 100);
}

export const columns: BasicColumn[] = [
  { title: '编码', dataIndex: 'code', width: 110 },
  { title: '名称', dataIndex: 'name', width: 120 },
  { title: '说明', dataIndex: 'subtitle', width: 180 },
  { title: '天数', dataIndex: 'durationDays', width: 70 },
  {
    title: '价格(元)',
    dataIndex: 'priceFen',
    width: 90,
    customRender: ({ text }) => (text == null ? '-' : fenToYuan(text)?.toFixed(2)),
  },
  {
    title: '划线价(元)',
    dataIndex: 'originalPriceFen',
    width: 100,
    customRender: ({ text }) => (text == null ? '-' : fenToYuan(text)?.toFixed(2)),
  },
  { title: 'IAP商品ID', dataIndex: 'iapProductId', width: 160 },
  { title: '开通积分', dataIndex: 'bonusPoints', width: 90 },
  {
    title: 'IAP类型',
    dataIndex: 'iapType',
    width: 120,
    customRender: ({ text }) => IAP_TYPES.find((item) => item.value === text)?.label || text,
  },
  { title: '排序', dataIndex: 'sortNo', width: 70 },
  {
    title: '状态',
    dataIndex: 'status',
    width: 70,
    customRender: ({ text }) => (text === 1 || text === '1' ? '上架' : '下架'),
  },
];

export const searchFormSchema: FormSchema[] = [
  { field: 'code', label: '编码', component: 'Input', colProps: { span: 6 } },
  { field: 'name', label: '名称', component: 'Input', colProps: { span: 6 } },
];

export const formSchema: FormSchema[] = [
  { label: '主键', field: 'id', component: 'Input', show: false },
  { field: 'code', label: '编码', component: 'Input', required: true, helpMessage: '如 month / year / lifetime' },
  { field: 'name', label: '名称', component: 'Input', required: true },
  { field: 'subtitle', label: '说明', component: 'Input' },
  { field: 'durationDays', label: '有效天数', component: 'InputNumber', defaultValue: 30, helpMessage: '0 表示永久' },
  {
    field: 'priceFen',
    label: '价格(元)',
    component: 'InputNumber',
    defaultValue: 0,
    required: true,
    componentProps: YUAN_INPUT,
    helpMessage: '页面填元，保存时按分写入数据库，如 298 表示 298.00 元',
  },
  {
    field: 'originalPriceFen',
    label: '划线价(元)',
    component: 'InputNumber',
    componentProps: YUAN_INPUT,
    helpMessage: '选填。页面填元，保存时按分写入',
  },
  { field: 'iapProductId', label: 'IAP商品ID', component: 'Input', required: true, helpMessage: '必须与 AGC 商品 ID 完全一致' },
  {
    field: 'bonusPoints',
    label: '开通奖励积分',
    component: 'InputNumber',
    defaultValue: 0,
    helpMessage: '用户开通该套餐时一次性发放，0 表示用系统默认（月100/季350/年1500/永久5000）',
  },
  { field: 'iapType', label: 'IAP类型', component: 'Select', defaultValue: 'nonrenew_sub', componentProps: { options: IAP_TYPES } },
  { field: 'sortNo', label: '排序', component: 'InputNumber', defaultValue: 0 },
  {
    field: 'status',
    label: '状态',
    component: 'Select',
    defaultValue: 1,
    componentProps: { options: [{ label: '上架', value: 1 }, { label: '下架', value: 0 }] },
  },
  { field: 'remark', label: '备注', component: 'Input' },
];

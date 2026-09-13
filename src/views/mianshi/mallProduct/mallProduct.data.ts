import { BasicColumn, FormSchema } from '/@/components/Table';
import { render } from '/@/utils/common/renderUtils';
import { listAll as listMallCategories } from '../mallCategory/mallCategory.api';

const YUAN_INPUT = {
  min: 0,
  precision: 2,
  step: 1,
  addonAfter: '元',
};

const categorySelect = {
  api: listMallCategories,
  labelField: 'name',
  valueField: 'id',
  immediate: true,
};

export const GOODS_TYPES = [
  { label: '虚拟', value: 'virtual' },
  { label: '实物', value: 'physical' },
  { label: '网盘链接', value: 'pan' },
];

export const PAY_TYPES = [
  { label: '积分', value: 'points' },
  { label: '现金', value: 'cash' },
  { label: '积分或现金', value: 'both' },
];

export const VIP_CASH_TYPES = [
  { label: '原价', value: 'none' },
  { label: '免费', value: 'free' },
  { label: '折扣', value: 'discount' },
];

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
  {
    title: '封面',
    dataIndex: 'coverUrl',
    width: 80,
    align: 'center',
    customRender: ({ text }) => render.renderImage({ text }),
  },
  { title: '名称', dataIndex: 'name', width: 160 },
  { title: '分类', dataIndex: 'categoryName', width: 100 },
  { title: '卖点', dataIndex: 'subtitle', width: 180 },
  {
    title: '形态',
    dataIndex: 'goodsType',
    width: 80,
    customRender: ({ text }) => GOODS_TYPES.find((item) => item.value === text)?.label || text,
  },
  {
    title: '支付',
    dataIndex: 'payType',
    width: 80,
    customRender: ({ text }) => PAY_TYPES.find((item) => item.value === text)?.label || text,
  },
  { title: '积分价', dataIndex: 'pointsPrice', width: 80 },
  {
    title: '现金价(元)',
    dataIndex: 'priceFen',
    width: 100,
    customRender: ({ text }) => (text == null ? '-' : fenToYuan(text)?.toFixed(2)),
  },
  {
    title: '会员积分',
    dataIndex: 'vipPointsFree',
    width: 90,
    customRender: ({ text }) => (text === 0 || text === '0' ? '原价' : '免费'),
  },
  {
    title: '会员现金',
    dataIndex: 'vipCashType',
    width: 90,
    customRender: ({ text, record }) => {
      if (text === 'free') {
        return '免费';
      }
      if (text === 'discount') {
        const pct = Number(record?.vipDiscountPct || 80);
        return `付${pct}%`;
      }
      return '原价';
    },
  },
  {
    title: '运费(元)',
    dataIndex: 'freightFen',
    width: 90,
    customRender: ({ text }) => (text == null ? '-' : fenToYuan(text)?.toFixed(2)),
  },
  {
    title: '库存',
    dataIndex: 'stock',
    width: 80,
    customRender: ({ text }) => (text === -1 || text === '-1' ? '不限' : text),
  },
  {
    title: '会员天数',
    dataIndex: 'memberDays',
    width: 90,
    customRender: ({ text }) => (text && Number(text) > 0 ? `${text}天` : '-'),
  },
  { title: '已售', dataIndex: 'soldCount', width: 70 },
  { title: '排序', dataIndex: 'sortNo', width: 70 },
  {
    title: '状态',
    dataIndex: 'status',
    width: 70,
    customRender: ({ text }) => (text === 1 || text === '1' ? '上架' : '下架'),
  },
];

export const searchFormSchema: FormSchema[] = [
  { field: 'name', label: '名称', component: 'Input', colProps: { span: 6 } },
  {
    field: 'categoryId',
    label: '分类',
    component: 'ApiSelect',
    colProps: { span: 6 },
    componentProps: categorySelect,
  },
  {
    field: 'goodsType',
    label: '形态',
    component: 'Select',
    colProps: { span: 6 },
    componentProps: { options: GOODS_TYPES },
  },
  {
    field: 'payType',
    label: '支付',
    component: 'Select',
    colProps: { span: 6 },
    componentProps: { options: PAY_TYPES },
  },
];

export const formSchema: FormSchema[] = [
  { label: '主键', field: 'id', component: 'Input', show: false },
  { field: 'name', label: '名称', component: 'Input', required: true },
  { field: 'subtitle', label: '卖点', component: 'Input' },
  {
    field: 'categoryId',
    label: '分类',
    component: 'ApiSelect',
    required: true,
    componentProps: categorySelect,
    helpMessage: 'App / PC 积分商城按此分类筛选',
  },
  {
    field: 'coverUrl',
    label: '封面图',
    component: 'JImageUpload',
    helpMessage: '商品列表和详情封面',
    componentProps: {
      fileMax: 1,
      text: '上传封面',
      listType: 'picture-card',
      bizPath: 'mianshi/mall',
    },
  },
  {
    field: 'images',
    label: '详情图',
    component: 'JImageUpload',
    helpMessage: '可上传多张，保存为逗号分隔地址',
    componentProps: {
      fileMax: 9,
      text: '上传图片',
      listType: 'picture-card',
      bizPath: 'mianshi/mall',
    },
  },
  { field: 'detail', label: '图文说明', component: 'InputTextArea', componentProps: { rows: 4 } },
  {
    field: 'goodsType',
    label: '形态',
    component: 'Select',
    defaultValue: 'virtual',
    required: true,
    componentProps: { options: GOODS_TYPES },
    helpMessage: '实物需填收货地址；网盘链接付款后在订单中查看',
  },
  {
    field: 'payType',
    label: '支付方式',
    component: 'Select',
    defaultValue: 'points',
    required: true,
    componentProps: { options: PAY_TYPES },
    helpMessage: '选「积分或现金」时，App 下单页让用户二选一',
  },
  {
    field: 'iapProductId',
    label: '华为 IAP 商品 ID',
    component: 'Input',
    ifShow: ({ values }) => values.payType === 'cash' || values.payType === 'both',
    helpMessage: '与 AGC「应用内购买」商品 ID 完全一致。消耗型填贴纸等可重复买的商品；会员天数虚拟商品按非续期订阅。未填则 App 无法拉起华为支付。',
  },
  {
    field: 'pointsPrice',
    label: '积分价',
    component: 'InputNumber',
    defaultValue: 0,
    ifShow: ({ values }) => values.payType !== 'cash',
    componentProps: { min: 0, precision: 0 },
  },
  {
    field: 'priceFen',
    label: '现金价(元)',
    component: 'InputNumber',
    defaultValue: 0,
    ifShow: ({ values }) => values.payType === 'cash' || values.payType === 'both',
    componentProps: YUAN_INPUT,
    helpMessage: '页面填元，保存时按分写入',
  },
  {
    field: 'originalPriceFen',
    label: '划线价(元)',
    component: 'InputNumber',
    ifShow: ({ values }) => values.payType === 'cash' || values.payType === 'both',
    componentProps: YUAN_INPUT,
  },
  {
    field: 'freightFen',
    label: '运费(元)',
    component: 'InputNumber',
    defaultValue: 0,
    ifShow: ({ values }) => values.goodsType === 'physical' && values.payType !== 'points',
    componentProps: YUAN_INPUT,
  },
  {
    field: 'stock',
    label: '库存',
    component: 'InputNumber',
    defaultValue: -1,
    helpMessage: '-1 表示不限库存',
    componentProps: { min: -1, precision: 0 },
  },
  {
    field: 'soldCount',
    label: '已售',
    component: 'InputNumber',
    ifShow: ({ values }) => !!values.id,
    componentProps: { disabled: true },
  },
  { field: 'virtualHint', label: '虚拟到账说明', component: 'Input', ifShow: ({ values }) => values.goodsType !== 'physical' },
  {
    field: 'panUrl',
    label: '网盘链接',
    component: 'Input',
    required: true,
    ifShow: ({ values }) => values.goodsType === 'pan',
    helpMessage: '不会出现在商品详情。积分兑换或华为支付成功后写入订单。',
  },
  {
    field: 'panCode',
    label: '提取码',
    component: 'Input',
    ifShow: ({ values }) => values.goodsType === 'pan',
  },
  {
    field: 'memberDays',
    label: '兑换会员天数',
    component: 'InputNumber',
    defaultValue: 0,
    ifShow: ({ values }) => values.goodsType === 'virtual',
    helpMessage: '大于 0 时，用户兑换/支付完成后自动开通对应天数会员。七天会员填 7。',
    componentProps: { min: 0, precision: 0 },
  },
  {
    field: 'vipPointsFree',
    label: '会员积分',
    component: 'JSwitch',
    defaultValue: 1,
    ifShow: ({ values }) => values.payType !== 'cash',
    componentProps: { options: [1, 0] },
    helpMessage: '打开后，有效会员兑换该积分商品不扣积分',
  },
  {
    field: 'vipCashType',
    label: '会员现金',
    component: 'Select',
    defaultValue: 'none',
    ifShow: ({ values }) => values.payType === 'cash' || values.payType === 'both',
    componentProps: { options: VIP_CASH_TYPES },
    helpMessage: '原价/免费/折扣。折扣按折后百分比计算，80 表示八折',
  },
  {
    field: 'vipDiscountPct',
    label: '折后百分比',
    component: 'InputNumber',
    defaultValue: 80,
    ifShow: ({ values }) =>
      (values.payType === 'cash' || values.payType === 'both') && values.vipCashType === 'discount',
    componentProps: { min: 1, max: 99, precision: 0, addonAfter: '%' },
    helpMessage: '80 表示会员付原价的 80%（八折）',
  },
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

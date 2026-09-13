import { BasicColumn, FormSchema } from '/@/components/Table';
import { pcaa } from '/@/utils/areaData/pcaUtils';
import { getAreaTextByCodeAnyLevel } from '/@/components/Form/src/utils/Area';
import { list as listUsers } from '../appUser/appUser.api';

export const columns: BasicColumn[] = [
  { title: '用户昵称', dataIndex: 'nickname', width: 140 },
  { title: '收货人', dataIndex: 'receiverName', width: 100 },
  { title: '手机', dataIndex: 'receiverPhone', width: 130 },
  { title: '省/自治区', dataIndex: 'province', width: 110 },
  { title: '市/州/盟', dataIndex: 'city', width: 110 },
  { title: '区/县/旗', dataIndex: 'district', width: 110 },
  { title: '详细地址', dataIndex: 'detail', width: 240 },
  {
    title: '默认',
    dataIndex: 'isDefault',
    width: 70,
    customRender: ({ text }) => (text === 1 || text === '1' ? '是' : ''),
  },
  { title: '更新时间', dataIndex: 'updateTime', width: 170 },
];

export const searchFormSchema: FormSchema[] = [
  { field: 'userNickname', label: '用户昵称', component: 'Input', colProps: { span: 6 } },
  { field: 'receiverName', label: '收货人', component: 'Input', colProps: { span: 6 } },
  { field: 'receiverPhone', label: '手机', component: 'Input', colProps: { span: 6 } },
];

export async function listAppUserOptions() {
  const page = await listUsers({ pageNo: 1, pageSize: 80 });
  const records = page?.records || [];
  return records.map((item) => ({
    label: item.nickname || item.username || String(item.id),
    value: item.id,
  }));
}

export function pcaNamesToCode(province?: string, city?: string, district?: string): string {
  if (!province) {
    return '';
  }
  const provinces = pcaa['86'] || {};
  let pCode = '';
  Object.keys(provinces).forEach((code) => {
    if (provinces[code] === province) {
      pCode = code;
    }
  });
  if (!pCode) {
    return '';
  }
  const cities = pcaa[pCode] || {};
  let cCode = '';
  Object.keys(cities).forEach((code) => {
    if (cities[code] === city) {
      cCode = code;
    }
  });
  if (!cCode) {
    return pCode;
  }
  const areas = pcaa[cCode] || {};
  let aCode = '';
  Object.keys(areas).forEach((code) => {
    if (areas[code] === district) {
      aCode = code;
    }
  });
  return aCode || cCode;
}

export function pcaCodeToNames(code?: string) {
  if (!code) {
    return { province: '', city: '', district: '' };
  }
  return {
    province: getAreaTextByCodeAnyLevel(code, false, 1) || '',
    city: getAreaTextByCodeAnyLevel(code, false, 2) || '',
    district: getAreaTextByCodeAnyLevel(code, false, 3) || '',
  };
}

export const formSchema: FormSchema[] = [
  { label: '主键', field: 'id', component: 'Input', show: false },
  {
    field: 'userId',
    label: '所属用户',
    component: 'ApiSelect',
    required: true,
    componentProps: {
      api: listAppUserOptions,
      labelField: 'label',
      valueField: 'value',
      immediate: true,
      showSearch: true,
      optionFilterProp: 'label',
      placeholder: '请选择 App 用户',
    },
  },
  { field: 'receiverName', label: '收货人', component: 'Input', required: true },
  { field: 'receiverPhone', label: '手机号', component: 'Input', required: true },
  {
    field: 'pca',
    label: '省市区县旗',
    component: 'JAreaSelect',
    required: true,
    helpMessage: '与 App 同一套行政区划：省/自治区、市/州/盟、区/县/旗',
  },
  { field: 'detail', label: '详细地址', component: 'Input', required: true },
  {
    field: 'isDefault',
    label: '设为默认',
    component: 'JSwitch',
    defaultValue: 0,
    componentProps: {
      options: [1, 0],
    },
  },
];

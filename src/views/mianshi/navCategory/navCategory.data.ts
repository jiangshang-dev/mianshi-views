import { h } from 'vue';
import { BasicColumn, FormSchema } from '/@/components/Table';
import { defHttp } from '/@/utils/http/axios';

export const columns: BasicColumn[] = [
  { title: '分类名称', dataIndex: 'name', width: 200 },
  {
    title: '图标',
    dataIndex: 'icon',
    width: 90,
    customRender: ({ text }) =>
      text
        ? h('img', { src: text, style: { width: '26px', height: '26px', objectFit: 'contain' } })
        : h('span', { style: { color: '#bfbfbf' } }, '—'),
  },
  { title: '排序', dataIndex: 'sortNo', width: 90 },
  {
    title: '状态',
    dataIndex: 'status',
    width: 100,
    customRender: ({ text }) =>
      h('span', { style: { color: text === 1 ? '#52c41a' : '#8c8c8c' } }, text === 1 ? '启用' : '停用'),
  },
  { title: '创建时间', dataIndex: 'createTime', width: 180 },
];

export const searchFormSchema: FormSchema[] = [
  { field: 'name', label: '分类名称', component: 'Input', colProps: { span: 8 } },
];

export const formSchema: FormSchema[] = [
  { label: '主键', field: 'id', component: 'Input', show: false },
  {
    field: 'name',
    label: '分类名称',
    component: 'Input',
    required: true,
    componentProps: { placeholder: '如：技术社区' },
  },
  {
    field: 'icon',
    label: '分类图标',
    component: 'JImageUpload',
    helpMessage: '从本地上传，复用 JEECG 文件上传',
    componentProps: {
      fileMax: 1,
      text: '上传图标',
      listType: 'picture-card',
      bizPath: 'mianshi/nav',
    },
  },
  {
    field: 'sortNo',
    label: '排序',
    component: 'InputNumber',
    defaultValue: 0,
    componentProps: { min: 0, style: { width: '100%' } },
    colProps: { span: 12 },
  },
  {
    field: 'status',
    label: '状态',
    component: 'Select',
    defaultValue: 1,
    componentProps: {
      options: [
        { label: '启用', value: 1 },
        { label: '停用', value: 0 },
      ],
    },
    colProps: { span: 12 },
  },
];

export function listCategories(params) {
  return defHttp.get({ url: '/mianshi/navCategory/list', params });
}

export function queryCategory(id: string) {
  return defHttp.get({ url: '/mianshi/navCategory/queryById', params: { id } });
}

export function saveOrUpdateCategory(params, isUpdate: boolean) {
  return defHttp.post({ url: isUpdate ? '/mianshi/navCategory/edit' : '/mianshi/navCategory/add', params });
}

export function deleteCategory(id: string) {
  return defHttp.delete({ url: '/mianshi/navCategory/delete', data: { id } }, { joinParamsToUrl: true });
}

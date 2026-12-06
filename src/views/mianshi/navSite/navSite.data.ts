import { h } from 'vue';
import { BasicColumn, FormSchema } from '/@/components/Table';
import { defHttp } from '/@/utils/http/axios';

export function listAllCategories() {
  return defHttp.get({ url: '/mianshi/navCategory/listAll' }).then((list: any[]) =>
    (list || []).map((item) => ({ label: item.name, value: item.id })),
  );
}

export const columns: BasicColumn[] = [
  {
    title: '图标',
    dataIndex: 'icon',
    width: 80,
    customRender: ({ text }) =>
      text
        ? h('img', { src: text, style: { width: '24px', height: '24px', objectFit: 'contain' } })
        : h('span', { style: { color: '#bfbfbf' } }, '—'),
  },
  { title: '分类', dataIndex: 'categoryName', width: 120 },
  { title: '名称', dataIndex: 'name', width: 160 },
  {
    title: '链接',
    dataIndex: 'url',
    width: 280,
    customRender: ({ text }) =>
      h('a', { href: text, target: '_blank', rel: 'noopener noreferrer' }, text),
  },
  { title: '描述', dataIndex: 'description', width: 220, ellipsis: true },
  { title: '排序', dataIndex: 'sortNo', width: 80 },
  {
    title: '状态',
    dataIndex: 'status',
    width: 90,
    customRender: ({ text }) =>
      h('span', { style: { color: text === 1 ? '#52c41a' : '#8c8c8c' } }, text === 1 ? '启用' : '停用'),
  },
];

export const searchFormSchema: FormSchema[] = [
  { field: 'name', label: '名称', component: 'Input', colProps: { span: 8 } },
];

export const formSchema: FormSchema[] = [
  { label: '主键', field: 'id', component: 'Input', show: false },
  {
    field: 'categoryId',
    label: '所属分类',
    component: 'ApiSelect',
    required: true,
    componentProps: {
      api: listAllCategories,
      labelField: 'label',
      valueField: 'value',
      placeholder: '请选择分类',
      immediate: true,
    },
    colProps: { span: 12 },
  },
  {
    field: 'name',
    label: '站点名称',
    component: 'Input',
    required: true,
    componentProps: { placeholder: '如：GitHub' },
    colProps: { span: 12 },
  },
  {
    field: 'url',
    label: '站点链接',
    component: 'Input',
    required: true,
    componentProps: { placeholder: 'https://...' },
  },
  {
    field: 'icon',
    label: '站点图标',
    component: 'JImageUpload',
    helpMessage: '从本地上传，复用 JEECG 文件上传；也可留空，前台用首字母兜底',
    componentProps: {
      fileMax: 1,
      text: '上传图标',
      listType: 'picture-card',
      bizPath: 'mianshi/nav',
    },
  },
  {
    field: 'description',
    label: '描述',
    component: 'Input',
    componentProps: { placeholder: '一句话描述', maxlength: 200 },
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

export function listSites(params) {
  return defHttp.get({ url: '/mianshi/navSite/list', params });
}

export function querySite(id: string) {
  return defHttp.get({ url: '/mianshi/navSite/queryById', params: { id } });
}

export function saveOrUpdateSite(params, isUpdate: boolean) {
  return defHttp.post({ url: isUpdate ? '/mianshi/navSite/edit' : '/mianshi/navSite/add', params });
}

export function deleteSite(id: string) {
  return defHttp.delete({ url: '/mianshi/navSite/delete', data: { id } }, { joinParamsToUrl: true });
}

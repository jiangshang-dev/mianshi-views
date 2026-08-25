import { h } from 'vue';
import { BasicColumn, FormSchema } from '/@/components/Table';
import { getFileAccessHttpUrl } from '/@/utils/common/compUtils';
import { isUploadedIcon } from './category.api';

/** 分类类型，对齐面试鸭：技能 / 公司 / 专项 */
export const CATEGORY_GROUPS = [
  { label: '技能', value: '技能' },
  { label: '公司', value: '公司' },
  { label: '专项', value: '专项' },
];

export const columns: BasicColumn[] = [
  {
    title: '分类ID',
    dataIndex: 'id',
    width: 160,
  },
  {
    title: '名称',
    dataIndex: 'name',
    width: 120,
  },
  {
    title: '图标',
    dataIndex: 'icon',
    width: 80,
    customRender: ({ text }) => {
      if (isUploadedIcon(text)) {
        return h('img', {
          src: getFileAccessHttpUrl(text),
          style: { width: '28px', height: '28px', objectFit: 'contain' },
        });
      }
      return text || '📘';
    },
  },
  {
    title: '类型',
    dataIndex: 'groupName',
    width: 120,
  },
  {
    title: '排序',
    dataIndex: 'orderNum',
    width: 80,
  },
  {
    title: '题目数',
    dataIndex: 'articleCount',
    width: 80,
  },
  {
    title: '状态',
    dataIndex: 'status',
    width: 80,
    customRender: ({ text }) => (text === 1 || text === '1' ? '启用' : '禁用'),
  },
];

export const searchFormSchema: FormSchema[] = [
  {
    field: 'name',
    label: '名称',
    component: 'Input',
    colProps: { span: 6 },
  },
  {
    field: 'groupName',
    label: '类型',
    component: 'Select',
    colProps: { span: 6 },
    componentProps: {
      options: CATEGORY_GROUPS,
      allowClear: true,
      placeholder: '技能 / 公司 / 专项',
    },
  },
];

export const formSchema: FormSchema[] = [
  {
    field: 'id',
    label: '分类ID',
    component: 'Input',
    show: false,
  },
  {
    field: 'name',
    label: '名称',
    component: 'Input',
    required: true,
    helpMessage: 'App 上展示的分类名，如 Java、Redis',
  },
  {
    field: 'icon',
    label: '图标',
    component: 'JImageUpload',
    helpMessage: '上传后在 App 分类卡片上显示',
    componentProps: {
      fileMax: 1,
      text: '上传图标',
      listType: 'picture-card',
      bizPath: 'mianshi/category',
    },
  },
  {
    field: 'groupName',
    label: '类型',
    component: 'Select',
    defaultValue: '技能',
    required: true,
    helpMessage: '技能、公司、专项分开管理，App 按这个分区展示',
    componentProps: {
      options: CATEGORY_GROUPS,
    },
  },
  {
    field: 'orderNum',
    label: '排序',
    component: 'InputNumber',
    defaultValue: 0,
    helpMessage: '数字越小越靠前',
    componentProps: { min: 0 },
  },
  {
    field: 'status',
    label: '状态',
    component: 'Select',
    defaultValue: 1,
    componentProps: {
      options: [
        { label: '启用', value: 1 },
        { label: '禁用', value: 0 },
      ],
    },
  },
  {
    field: 'source',
    label: '来源',
    component: 'Input',
    defaultValue: 'remote_api',
    show: false,
  },
  {
    field: 'path',
    label: '路径',
    component: 'Input',
    show: false,
  },
  {
    field: 'articleCount',
    label: '题目数',
    component: 'InputNumber',
    defaultValue: 0,
    show: false,
  },
];

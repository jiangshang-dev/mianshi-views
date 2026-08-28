import { BasicColumn, FormSchema } from '/@/components/Table';

export const columns: BasicColumn[] = [
  { title: '名称', dataIndex: 'name', width: 180 },
  { title: '类型', dataIndex: 'fileType', width: 90 },
  { title: '文件', dataIndex: 'fileName', width: 220, ellipsis: true },
  { title: '备注', dataIndex: 'remark', ellipsis: true },
  { title: '上传时间', dataIndex: 'createTime', width: 170 },
];

export const searchFormSchema: FormSchema[] = [
  {
    field: 'name',
    label: '名称',
    component: 'Input',
    colProps: { span: 6 },
  },
  {
    field: 'fileType',
    label: '类型',
    component: 'Select',
    colProps: { span: 6 },
    componentProps: {
      options: [
        { label: 'PDF', value: 'pdf' },
        { label: '图片', value: 'image' },
        { label: '文档', value: 'doc' },
        { label: '文本', value: 'txt' },
      ],
      allowClear: true,
    },
  },
];

export const formSchema: FormSchema[] = [
  { label: '主键', field: 'id', component: 'Input', show: false },
  {
    field: 'name',
    label: '素材名称',
    component: 'Input',
    componentProps: { placeholder: '可留空，默认用文件名' },
  },
  {
    field: 'fileUrl',
    label: '上传文件',
    component: 'JUpload',
    required: true,
    componentProps: {
      maxCount: 1,
      bizPath: 'mianshi/material',
      text: '上传 PDF / 图片 / Word',
    },
  },
  {
    field: 'remark',
    label: '备注',
    component: 'InputTextArea',
    componentProps: { rows: 3, placeholder: '例如：Vue 面试截图合集' },
  },
];

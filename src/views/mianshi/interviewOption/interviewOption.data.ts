import { BasicColumn, FormSchema } from '/@/components/Table';

export const OPTION_TYPES = [
  { label: '岗位', value: 'role' },
  { label: '工作经验', value: 'level' },
  { label: '面试难度', value: 'difficulty' },
];

export const columns: BasicColumn[] = [
  {
    title: '类型',
    dataIndex: 'optionType',
    width: 110,
    customRender: ({ text }) => {
      const hit = OPTION_TYPES.find((item) => item.value === text);
      return hit ? hit.label : text;
    },
  },
  {
    title: '名称',
    dataIndex: 'name',
    width: 140,
  },
  {
    title: '面试官',
    dataIndex: 'interviewerTitle',
    width: 180,
  },
  {
    title: '考察方向',
    dataIndex: 'focusModules',
    width: 220,
  },
  {
    title: '默认',
    dataIndex: 'isDefault',
    width: 70,
    customRender: ({ text }) => (text === 1 || text === '1' ? '是' : '否'),
  },
  {
    title: '排序',
    dataIndex: 'orderNum',
    width: 70,
  },
  {
    title: '状态',
    dataIndex: 'status',
    width: 70,
    customRender: ({ text }) => (text === 1 || text === '1' ? '启用' : '停用'),
  },
];

export const searchFormSchema: FormSchema[] = [
  {
    field: 'optionType',
    label: '类型',
    component: 'Select',
    colProps: { span: 6 },
    componentProps: { options: OPTION_TYPES, allowClear: true },
  },
  {
    field: 'name',
    label: '名称',
    component: 'Input',
    colProps: { span: 6 },
  },
];

export const formSchema: FormSchema[] = [
  {
    label: '主键',
    field: 'id',
    component: 'Input',
    show: false,
  },
  {
    field: 'optionType',
    label: '类型',
    component: 'Select',
    required: true,
    componentProps: { options: OPTION_TYPES },
  },
  {
    field: 'name',
    label: '名称',
    component: 'Input',
    required: true,
  },
  {
    field: 'interviewerTitle',
    label: '面试官人设',
    component: 'Input',
    helpMessage: '仅岗位需要。留空则自动生成「资深{岗位}面试官」',
    ifShow: ({ values }) => values.optionType === 'role',
  },
  {
    field: 'aliases',
    label: '简历匹配词',
    component: 'Input',
    helpMessage: '逗号分隔，用于根据简历推荐岗位/年限',
    ifShow: ({ values }) => values.optionType === 'role' || values.optionType === 'level',
  },
  {
    field: 'focusModules',
    label: '考察方向',
    component: 'InputTextArea',
    componentProps: { rows: 3, placeholder: '逗号分隔，如：Vue / React,工程化与性能' },
    ifShow: ({ values }) => values.optionType === 'role',
  },
  {
    field: 'isDefault',
    label: '默认选中',
    component: 'Select',
    defaultValue: 0,
    componentProps: {
      options: [
        { label: '否', value: 0 },
        { label: '是', value: 1 },
      ],
    },
  },
  {
    field: 'orderNum',
    label: '排序',
    component: 'InputNumber',
    defaultValue: 0,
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
  },
  {
    field: 'remark',
    label: '备注',
    component: 'Input',
  },
];

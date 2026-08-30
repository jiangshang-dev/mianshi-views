import { BasicColumn, FormSchema } from '/@/components/Table';
import { ALL_LANGS, langLabel } from '../ojProblem/ojLang';

export const columns: BasicColumn[] = [
  { title: '题目ID', dataIndex: 'problemId', width: 180 },
  {
    title: '语言',
    dataIndex: 'lang',
    width: 140,
    customRender: ({ text }) => langLabel(text),
  },
  { title: '默认', dataIndex: 'isDefault', width: 80 },
];

export const searchFormSchema: FormSchema[] = [
  { field: 'problemId', label: '题目ID', component: 'Input', colProps: { span: 6 } },
  {
    field: 'lang',
    label: '语言',
    component: 'Select',
    colProps: { span: 6 },
    componentProps: { options: ALL_LANGS, allowClear: true },
  },
];

export const formSchema: FormSchema[] = [
  { label: '主键', field: 'id', component: 'Input', show: false },
  { field: 'problemId', label: '题目ID', component: 'Input', required: true },
  {
    field: 'lang',
    label: '语言',
    component: 'Select',
    required: true,
    componentProps: { options: ALL_LANGS, showSearch: true, optionFilterProp: 'label' },
  },
  {
    field: 'starterCode',
    label: '起始代码',
    component: 'InputTextArea',
    required: true,
    colProps: { span: 24 },
    componentProps: { rows: 12, placeholder: 'App 切换到该语言时展示的模板' },
  },
  {
    field: 'isDefault',
    label: '默认语言',
    component: 'RadioGroup',
    defaultValue: 0,
    componentProps: {
      options: [
        { label: '是', value: 1 },
        { label: '否', value: 0 },
      ],
    },
  },
];

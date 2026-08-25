import { BasicColumn, FormSchema } from '/@/components/Table';
import { listAllCategories } from '../category/category.api';

const DIFFICULTY_OPTIONS = [
  { label: '初级', value: '初级' },
  { label: '中级', value: '中级' },
  { label: '高级', value: '高级' },
  { label: '高频', value: '高频' },
];

export function parseJsonList(raw: unknown): string[] {
  if (Array.isArray(raw)) {
    return raw.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof raw !== 'string' || !raw.trim()) {
    return [];
  }
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.map((item) => String(item).trim()).filter(Boolean);
    }
  } catch {
    return raw
      .split(/[,，]/)
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}

export function toJsonList(raw: unknown): string {
  return JSON.stringify(parseJsonList(raw));
}

export const columns: BasicColumn[] = [
  {
    title: '题目ID',
    dataIndex: 'id',
    width: 140,
  },
  {
    title: '标题',
    dataIndex: 'title',
    width: 280,
  },
  {
    title: '分类',
    dataIndex: 'categoryName',
    width: 140,
  },
  {
    title: '难度',
    dataIndex: 'difficulty',
    width: 80,
  },
  {
    title: '热门',
    dataIndex: 'hot',
    width: 70,
    customRender: ({ text }) => (text === 1 || text === '1' ? '是' : '否'),
  },
  {
    title: '浏览',
    dataIndex: 'viewCount',
    width: 70,
  },
  {
    title: '状态',
    dataIndex: 'status',
    width: 70,
    customRender: ({ text }) => (text === 1 || text === '1' ? '启用' : '禁用'),
  },
];

export const searchFormSchema: FormSchema[] = [
  {
    field: 'title',
    label: '标题',
    component: 'Input',
    colProps: { span: 6 },
  },
  {
    field: 'categoryId',
    label: '分类',
    component: 'ApiSelect',
    colProps: { span: 6 },
    componentProps: {
      api: listAllCategories,
      labelField: 'label',
      valueField: 'id',
      immediate: true,
    },
  },
  {
    field: 'difficulty',
    label: '难度',
    component: 'Select',
    colProps: { span: 6 },
    componentProps: {
      options: DIFFICULTY_OPTIONS,
      allowClear: true,
      placeholder: '请选择难度',
    },
  },
];

export const formSchema: FormSchema[] = [
  {
    field: 'id',
    label: '题目ID',
    component: 'Input',
    show: false,
  },
  {
    field: 'title',
    label: '标题',
    component: 'Input',
    required: true,
  },
  {
    field: 'categoryId',
    label: '分类',
    component: 'ApiSelect',
    required: true,
    componentProps: ({ formModel }) => {
      return {
        api: listAllCategories,
        labelField: 'label',
        valueField: 'id',
        immediate: true,
        onChange: (_val, option) => {
          formModel.categoryName = option?.name || '';
        },
      };
    },
  },
  {
    field: 'categoryName',
    label: '分类名称',
    component: 'Input',
    show: false,
  },
  {
    field: 'tags',
    label: '标签',
    component: 'Select',
    helpMessage: '输入后回车添加，App 列表上展示，如 集合、JVM',
    componentProps: {
      mode: 'tags',
      placeholder: '输入后回车添加',
      tokenSeparators: [',', '，'],
      open: false,
    },
  },
  {
    field: 'difficulty',
    label: '难度',
    component: 'Select',
    defaultValue: '中级',
    helpMessage: 'App 题目卡片上的难度标记',
    componentProps: {
      options: DIFFICULTY_OPTIONS,
      placeholder: '请选择难度',
    },
  },
  {
    field: 'hot',
    label: '热门',
    component: 'Select',
    defaultValue: 0,
    componentProps: {
      options: [
        { label: '是', value: 1 },
        { label: '否', value: 0 },
      ],
    },
  },
  {
    field: 'knowledgePoints',
    label: '知识点',
    component: 'Select',
    helpMessage: '输入后回车添加，详情页展示，如 HashMap、红黑树',
    componentProps: {
      mode: 'tags',
      placeholder: '输入后回车添加',
      tokenSeparators: [',', '，'],
      open: false,
    },
  },
  {
    field: 'content',
    label: '标准答案',
    component: 'JMarkdownEditor',
    helpMessage: '支持 Markdown，工具栏可插入图片、代码块、表格',
    colProps: { span: 24 },
    componentProps: { height: 320 },
  },
  {
    field: 'interviewAnswer',
    label: '面试回答',
    component: 'JMarkdownEditor',
    helpMessage: '支持 Markdown，工具栏可插入图片、代码块、表格',
    colProps: { span: 24 },
    componentProps: { height: 280 },
  },
  {
    field: 'viewCount',
    label: '浏览次数',
    component: 'InputNumber',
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
];

import { h } from 'vue';
import { BasicColumn, FormSchema } from '/@/components/Table';
import { useMessage } from '/@/hooks/web/useMessage';
import JSwitch from '/@/components/Form/src/jeecg/components/JSwitch.vue';
import { listCategoriesByGroup } from '../category/category.api';
import { listAllGroups } from '../categoryGroup/categoryGroup.api';
import { saveOrUpdate } from './question.api';
import QuestionPolishEditor from './QuestionPolishEditor.vue';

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

/** 文本域：每行一条 B 站链接 / 嵌入代码 / 分享文案 */
export function parseUrlLines(raw: unknown): string[] {
  if (Array.isArray(raw)) {
    return raw.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof raw !== 'string' || !raw.trim()) {
    return [];
  }
  const trimmed = raw.trim();
  if (trimmed.startsWith('[')) {
    return parseJsonList(trimmed);
  }
  return trimmed
    .split(/\n/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export function toUrlJson(raw: unknown): string {
  const list = parseUrlLines(raw);
  return list.length === 0 ? '' : JSON.stringify(list);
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
    title: '类型',
    dataIndex: 'categoryGroup',
    width: 90,
  },
  {
    title: '分类',
    dataIndex: 'categoryName',
    width: 120,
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
    width: 90,
    align: 'center',
    customRender: ({ text, record }) => {
      return h(JSwitch, {
        value: Number(text) === 1 ? 1 : 0,
        options: [1, 0],
        onChange: (val) => {
          const { createMessage } = useMessage();
          saveOrUpdate({ id: record.id, status: val }, true)
            .then(() => {
              record.status = val;
              createMessage.success(val === 1 ? '已启用' : '已禁用');
            })
            .catch(() => {
              createMessage.error('状态更新失败');
            });
        },
      });
    },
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
    field: 'categoryGroup',
    label: '类型',
    component: 'ApiSelect',
    colProps: { span: 6 },
    componentProps: ({ formModel }) => {
      return {
        api: listAllGroups,
        labelField: 'label',
        valueField: 'value',
        immediate: true,
        allowClear: true,
        placeholder: '请选择分区',
        onChange: () => {
          formModel.categoryId = undefined;
        },
      };
    },
  },
  {
    field: 'categoryId',
    label: '分类',
    component: 'ApiSelect',
    colProps: { span: 6 },
    componentProps: ({ formModel }) => {
      return {
        api: listCategoriesByGroup,
        params: { groupName: formModel.categoryGroup },
        labelField: 'label',
        valueField: 'id',
        immediate: true,
        allowClear: true,
        placeholder: formModel.categoryGroup ? '请选择分类' : '请先选择类型',
        disabled: !formModel.categoryGroup,
      };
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
    field: 'categoryGroup',
    label: '类型',
    component: 'ApiSelect',
    required: true,
    defaultValue: '技能',
    helpMessage: '先选分区，再选该分区下的分类。分区在「分类分区」里维护',
    componentProps: ({ formModel }) => {
      return {
        api: listAllGroups,
        labelField: 'label',
        valueField: 'value',
        immediate: true,
        placeholder: '请选择分区',
        onChange: () => {
          formModel.categoryId = undefined;
          formModel.categoryName = '';
        },
      };
    },
  },
  {
    field: 'categoryId',
    label: '分类',
    component: 'ApiSelect',
    required: true,
    componentProps: ({ formModel }) => {
      return {
        api: listCategoriesByGroup,
        params: { groupName: formModel.categoryGroup },
        labelField: 'label',
        valueField: 'id',
        immediate: true,
        placeholder: formModel.categoryGroup ? '请选择分类' : '请先选择类型',
        disabled: !formModel.categoryGroup,
        onChange: (_val, option) => {
          formModel.categoryName = option?.name || option?.label || '';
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
    field: 'bilibiliUrls',
    label: 'B站视频',
    component: 'InputTextArea',
    helpMessage: '可空。每行一条，支持播放页链接、嵌入 iframe、或带标题的分享文案。有链接时 App 详情才显示「视频」Tab',
    colProps: { span: 24 },
    componentProps: {
      rows: 4,
      placeholder:
        '每行一条，例如：\nhttps://www.bilibili.com/video/BV171846HEUo\n或粘贴嵌入代码 / 分享文案',
    },
  },
  {
    field: 'content',
    label: '标准答案',
    component: 'Input',
    helpMessage: '支持 Markdown。点「AI 润色」流式改稿，对照差异后再插入或丢弃',
    colProps: { span: 24 },
    render: ({ model, field }) => {
      return h(QuestionPolishEditor, {
        value: model[field],
        height: 320,
        fieldType: 'content',
        title: model.title,
        categoryName: model.categoryName,
        questionId: model.id,
        'onUpdate:value': (val: string) => {
          model[field] = val;
        },
      });
    },
  },
  {
    field: 'interviewAnswer',
    label: '面试回答',
    component: 'Input',
    helpMessage: '支持 Markdown。点「AI 润色」流式改稿，对照差异后再插入或丢弃',
    colProps: { span: 24 },
    render: ({ model, field }) => {
      return h(QuestionPolishEditor, {
        value: model[field],
        height: 280,
        fieldType: 'interviewAnswer',
        title: model.title,
        categoryName: model.categoryName,
        questionId: model.id,
        'onUpdate:value': (val: string) => {
          model[field] = val;
        },
      });
    },
  },
  {
    field: 'viewCount',
    label: '浏览次数',
    component: 'InputNumber',
  },
  {
    field: 'status',
    label: '状态',
    component: 'JSwitch',
    defaultValue: 1,
    componentProps: {
      options: [1, 0],
    },
  },
];

import { h } from 'vue';
import { BasicColumn, FormSchema } from '/@/components/Table';
import { render } from '/@/utils/common/renderUtils';
import { useMessage } from '/@/hooks/web/useMessage';
import JSwitch from '/@/components/Form/src/jeecg/components/JSwitch.vue';
import { listAll } from '../blogCategory/blogCategory.api';
import { toggleRecommend } from './blogArticle.api';

const categorySelect = {
  api: listAll,
  labelField: 'name',
  valueField: 'id',
  immediate: true,
};

export const columns: BasicColumn[] = [
  {
    title: '封面',
    dataIndex: 'coverUrl',
    width: 80,
    align: 'center',
    customRender: ({ text }) => render.renderImage({ text }),
  },
  { title: '标题', dataIndex: 'title', width: 240 },
  { title: '分类', dataIndex: 'categoryName', width: 100 },
  { title: '作者', dataIndex: 'authorName', width: 100 },
  { title: '投稿用户', dataIndex: 'authorUserId', width: 110 },
  { title: '阅读', dataIndex: 'viewCount', width: 70 },
  { title: '点赞', dataIndex: 'likeCount', width: 70 },
  { title: '评论', dataIndex: 'commentCount', width: 70 },
  {
    title: '推荐',
    dataIndex: 'recommend',
    width: 80,
    align: 'center',
    customRender: ({ text, record }) =>
      h(JSwitch, {
        value: Number(text) === 1 ? 1 : 0,
        options: [1, 0],
        onChange: (val) => {
          const rec = val === 1 || val === '1' ? 1 : 0;
          const { createMessage } = useMessage();
          toggleRecommend(record.id, rec)
            .then(() => {
              record.recommend = rec;
              createMessage.success(rec === 1 ? '已设为推荐' : '已取消推荐');
            })
            .catch(() => createMessage.error('更新失败'));
        },
      }),
  },
  {
    title: 'VIP',
    dataIndex: 'vipOnly',
    width: 80,
    align: 'center',
    customRender: ({ text }) => (text === 1 || text === '1' ? '是' : '否'),
  },
    {
        title: '状态',
        dataIndex: 'status',
        width: 90,
        customRender: ({ text }) => {
          if (text === 1 || text === '1') return '已上架';
          if (text === 2 || text === '2') return '已驳回';
          return '待审核';
        },
      },
];

export const searchFormSchema: FormSchema[] = [
  { field: 'title', label: '标题', component: 'Input', colProps: { span: 6 } },
  {
    field: 'status',
    label: '状态',
    component: 'Select',
    colProps: { span: 6 },
    componentProps: {
      options: [
        { label: '待审核/下架', value: 0 },
        { label: '已上架', value: 1 },
        { label: '已驳回', value: 2 },
      ],
    },
  },
  {
    field: 'categoryId',
    label: '分类',
    component: 'ApiSelect',
    colProps: { span: 6 },
    componentProps: categorySelect,
  },
];

export const formSchema: FormSchema[] = [
  { field: 'id', label: '主键', component: 'Input', show: false },
  { field: 'title', label: '标题', component: 'Input', required: true },
  {
    field: 'categoryId',
    label: '分类',
    component: 'ApiSelect',
    required: true,
    componentProps: categorySelect,
  },
  { field: 'authorName', label: '作者', component: 'Input', defaultValue: '码上 Offer' },
  { field: 'summary', label: '摘要', component: 'InputTextArea', componentProps: { rows: 2 } },
  {
    field: 'coverUrl',
    label: '封面',
    component: 'JImageUpload',
    componentProps: { fileMax: 1, text: '上传封面', listType: 'picture-card', bizPath: 'mianshi/blog' },
  },
  {
    field: 'content',
    label: '正文',
    component: 'JMarkdownEditor',
    required: true,
    colProps: { span: 24 },
    componentProps: { height: 360 },
    helpMessage: '支持 Markdown，与题库正文同一套编辑器',
  },
  {
    field: 'recommend',
    label: '推荐',
    component: 'JSwitch',
    defaultValue: 0,
    componentProps: { options: [1, 0] },
    helpMessage: '打开后出现在 App「推荐」Tab',
  },
  {
    field: 'vipOnly',
    label: '会员全文',
    component: 'JSwitch',
    defaultValue: 0,
    componentProps: { options: [1, 0] },
    helpMessage: '打开后非会员只能看预览，引导开通会员',
  },
  {
    field: 'vipPreview',
    label: '会员预览',
    component: 'InputTextArea',
    ifShow: ({ values }) => values.vipOnly === 1 || values.vipOnly === '1',
    componentProps: { rows: 3 },
    helpMessage: '留空则按阅读规则里的字数截取正文',
  },
  { field: 'sortNo', label: '排序', component: 'InputNumber', defaultValue: 0 },
  {
    field: 'status',
    label: '状态',
    component: 'Select',
    defaultValue: 1,
    componentProps: {
      options: [
        { label: '待审核/下架', value: 0 },
        { label: '已上架', value: 1 },
        { label: '已驳回', value: 2 },
      ],
    },
  },
  { field: 'rejectReason', label: '驳回原因', component: 'Input' },
  { field: 'remark', label: '备注', component: 'Input' },
];

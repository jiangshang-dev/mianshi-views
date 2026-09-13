import { h } from 'vue';
import { BasicColumn, FormSchema } from '/@/components/Table';
import { render } from '/@/utils/common/renderUtils';
import { useMessage } from '/@/hooks/web/useMessage';
import JSwitch from '/@/components/Form/src/jeecg/components/JSwitch.vue';
import { listAll } from '../bookCategory/bookCategory.api';
import { saveOrUpdate } from './bookList.api';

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
  { title: '书名', dataIndex: 'title', width: 220 },
  { title: '分类', dataIndex: 'categoryName', width: 100 },
  { title: '作者', dataIndex: 'authorName', width: 110 },
  { title: '阅读', dataIndex: 'viewCount', width: 70 },
  {
    title: '本周精选',
    dataIndex: 'recommend',
    width: 90,
    align: 'center',
    customRender: ({ text, record }) =>
      h(JSwitch, {
        value: Number(text) === 1 ? 1 : 0,
        options: [1, 0],
        onChange: (val) => {
          const rec = val === 1 || val === '1' ? 1 : 0;
          const { createMessage } = useMessage();
          saveOrUpdate({ id: record.id, recommend: rec }, true)
            .then(() => {
              record.recommend = rec;
              createMessage.success(rec === 1 ? '已设为本周精选' : '已取消精选');
            })
            .catch(() => createMessage.error('更新失败'));
        },
      }),
  },
  {
    title: '精选',
    dataIndex: 'featured',
    width: 80,
    align: 'center',
    customRender: ({ text, record }) =>
      h(JSwitch, {
        value: Number(text) === 1 ? 1 : 0,
        options: [1, 0],
        onChange: (val) => {
          const rec = val === 1 || val === '1' ? 1 : 0;
          const { createMessage } = useMessage();
          saveOrUpdate({ id: record.id, featured: rec }, true)
            .then(() => {
              record.featured = rec;
              createMessage.success(rec === 1 ? '已加入精选' : '已移出精选');
            })
            .catch(() => createMessage.error('更新失败'));
        },
      }),
  },
  {
    title: '状态',
    dataIndex: 'status',
    width: 80,
    customRender: ({ text }) => (text === 1 || text === '1' ? '上架' : '下架'),
  },
];

export const searchFormSchema: FormSchema[] = [
  { field: 'title', label: '书名', component: 'Input', colProps: { span: 6 } },
  {
    field: 'categoryId',
    label: '分类',
    component: 'ApiSelect',
    colProps: { span: 6 },
    componentProps: categorySelect,
  },
  {
    field: 'status',
    label: '状态',
    component: 'Select',
    colProps: { span: 6 },
    componentProps: {
      options: [
        { label: '下架', value: 0 },
        { label: '上架', value: 1 },
      ],
    },
  },
];

export const formSchema: FormSchema[] = [
  { field: 'id', label: '主键', component: 'Input', show: false },
  { field: 'title', label: '书名', component: 'Input', required: true },
  {
    field: 'categoryId',
    label: '分类',
    component: 'ApiSelect',
    required: true,
    componentProps: categorySelect,
  },
  { field: 'authorName', label: '作者', component: 'Input', defaultValue: '码上 Offer' },
  { field: 'subtitle', label: '简介', component: 'InputTextArea', componentProps: { rows: 2 } },
  { field: 'quoteText', label: '金句', component: 'Input', helpMessage: '如：读一本好书，遇见更强的自己' },
  { field: 'tag', label: '角标', component: 'Input', helpMessage: '如：重磅推荐' },
  {
    field: 'coverUrl',
    label: '封面',
    component: 'JImageUpload',
    componentProps: { fileMax: 1, text: '上传封面', listType: 'picture-card', bizPath: 'mianshi/book' },
  },
  {
    field: 'pdfUrl',
    label: '图书文件',
    component: 'JUpload',
    required: true,
    componentProps: {
      maxCount: 1,
      bizPath: 'mianshi/book',
      text: '上传图书',
    fileType: 'file',
    },
    helpMessage: '上传后 App 按页阅读，不会向用户展示文件名或格式',
  },
  {
    field: 'recommend',
    label: '本周精选',
    component: 'JSwitch',
    defaultValue: 0,
    componentProps: { options: [1, 0] },
  },
  {
    field: 'featured',
    label: '精选图书',
    component: 'JSwitch',
    defaultValue: 1,
    componentProps: { options: [1, 0] },
  },
  { field: 'sortNo', label: '排序', component: 'InputNumber', defaultValue: 0 },
  {
    field: 'status',
    label: '状态',
    component: 'Select',
    defaultValue: 1,
    componentProps: {
      options: [
        { label: '下架', value: 0 },
        { label: '上架', value: 1 },
      ],
    },
  },
  { field: 'remark', label: '备注', component: 'Input' },
];

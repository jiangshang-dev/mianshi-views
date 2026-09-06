import { h } from 'vue';
import { BasicColumn, FormSchema } from '/@/components/Table';
import { useMessage } from '/@/hooks/web/useMessage';
import JSwitch from '/@/components/Form/src/jeecg/components/JSwitch.vue';
import { listAll } from '../forumCategory/forumCategory.api';
import { saveOrUpdate, toggleFeatured } from './forumPost.api';

export const columns: BasicColumn[] = [
  { title: '标题', dataIndex: 'title', width: 240 },
  { title: '分类', dataIndex: 'categoryName', width: 100 },
  { title: '作者', dataIndex: 'nickname', width: 120 },
  { title: 'IP', dataIndex: 'ipAddress', width: 140 },
  { title: '回复', dataIndex: 'replyCount', width: 70 },
  { title: '点赞', dataIndex: 'likeCount', width: 70 },
  {
    title: '置顶',
    dataIndex: 'pinned',
    width: 80,
    align: 'center',
    customRender: ({ text, record }) =>
      h(JSwitch, {
        value: Number(text) === 1 ? 1 : 0,
        options: [1, 0],
        onChange: (val) => {
          const { createMessage } = useMessage();
          saveOrUpdate({ id: record.id, pinned: val })
            .then(() => {
              record.pinned = val;
              createMessage.success(val === 1 ? '已置顶' : '已取消置顶');
            })
            .catch(() => createMessage.error('更新失败'));
        },
      }),
  },
  {
    title: '精华',
    dataIndex: 'featured',
    width: 80,
    align: 'center',
    customRender: ({ text, record }) =>
      h(JSwitch, {
        value: Number(text) === 1 ? 1 : 0,
        options: [1, 0],
        onChange: (val) => {
          const { createMessage } = useMessage();
          toggleFeatured(record.id, val)
            .then(() => {
              record.featured = val;
              createMessage.success(val === 1 ? '已设为精华' : '已取消精华');
            })
            .catch(() => createMessage.error('更新失败'));
        },
      }),
  },
  {
    title: '状态',
    dataIndex: 'status',
    width: 90,
    customRender: ({ text }) => (text === 1 || text === '1' ? '公开' : '仅自己可见'),
  },
];

export const searchFormSchema: FormSchema[] = [
  { field: 'title', label: '标题', component: 'Input', colProps: { span: 6 } },
  {
    field: 'categoryId',
    label: '分类',
    component: 'ApiSelect',
    colProps: { span: 6 },
    componentProps: { api: listAll, labelField: 'name', valueField: 'id' },
  },
];

export const formSchema: FormSchema[] = [
  { field: 'id', label: '主键', component: 'Input', show: false },
  { field: 'title', label: '标题', component: 'Input', dynamicDisabled: true },
  { field: 'nickname', label: '作者', component: 'Input', dynamicDisabled: true },
  { field: 'ipAddress', label: 'IP', component: 'Input', dynamicDisabled: true },
  { field: 'content', label: '正文', component: 'InputTextArea', componentProps: { rows: 8 }, dynamicDisabled: true },
  { field: 'pinned', label: '置顶', component: 'JSwitch', componentProps: { options: [1, 0] } },
  { field: 'featured', label: '精华', component: 'JSwitch', componentProps: { options: [1, 0] } },
  {
    field: 'status',
    label: '状态',
    component: 'Select',
    componentProps: { options: [{ label: '公开', value: 1 }, { label: '仅自己可见', value: 0 }] },
  },
  { field: 'rejectReason', label: '审核原因', component: 'Input' },
];

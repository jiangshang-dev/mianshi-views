import { h } from 'vue';
import { BasicColumn, FormSchema } from '/@/components/Table';
import { defHttp } from '/@/utils/http/axios';

export const ACCESS_OPTIONS = [
  { label: '免费', value: 'FREE' },
  { label: '平台会员', value: 'PLATFORM_VIP' },
  { label: '空间会员', value: 'SPACE_VIP' },
];

export const STATUS_OPTIONS = [
  { label: '已上架', value: 1 },
  { label: '已下架', value: 0 },
];

export function accessText(value?: string) {
  return ACCESS_OPTIONS.find((item) => item.value === value)?.label || '免费';
}

export const columns: BasicColumn[] = [
  {
    title: '封面',
    dataIndex: 'coverUrl',
    width: 96,
    customRender: ({ text }) =>
      text
        ? h('img', {
            src: text,
            style: { width: '72px', height: '40px', objectFit: 'cover', borderRadius: '4px' },
          })
        : h('span', { style: { color: '#bfbfbf' } }, '—'),
  },
  { title: '标题', dataIndex: 'title', width: 260, ellipsis: true },
  {
    title: '时长',
    dataIndex: 'durationSec',
    width: 90,
    customRender: ({ text }) =>
      text ? `${Math.floor(text / 60)}:${String(text % 60).padStart(2, '0')}` : '-',
  },
  {
    title: '访问权限',
    dataIndex: 'accessType',
    width: 110,
    customRender: ({ text }) =>
      h(
        'span',
        { style: { color: text === 'FREE' ? '#1677ff' : '#fa8c16' } },
        accessText(text),
      ),
  },
  {
    title: '状态',
    dataIndex: 'status',
    width: 90,
    customRender: ({ text }) =>
      h(
        'span',
        { style: { color: text === 1 ? '#52c41a' : '#8c8c8c' } },
        text === 1 ? '已上架' : '已下架',
      ),
  },
  { title: '播放量', dataIndex: 'viewCount', width: 90 },
  { title: '点赞/点踩', dataIndex: 'likeCount', width: 110, customRender: ({ record }) => `${record.likeCount || 0} / ${record.dislikeCount || 0}` },
  {
    title: '展示赞踩数',
    dataIndex: 'showLikeDislike',
    width: 110,
    customRender: ({ text }) =>
      h(
        'span',
        { style: { color: text === 0 ? '#8c8c8c' : '#52c41a' } },
        text === 0 ? '已关闭' : '展示中',
      ),
  },
  { title: '发布时间', dataIndex: 'publishTime', width: 170 },
];

export const searchFormSchema: FormSchema[] = [
  { field: 'title', label: '标题', component: 'Input', colProps: { span: 8 } },
  {
    field: 'status',
    label: '状态',
    component: 'Select',
    componentProps: { options: STATUS_OPTIONS, allowClear: true },
    colProps: { span: 8 },
  },
  {
    field: 'accessType',
    label: '权限',
    component: 'Select',
    componentProps: { options: ACCESS_OPTIONS, allowClear: true },
    colProps: { span: 8 },
  },
];

export const formSchema: FormSchema[] = [
  { label: '主键', field: 'id', component: 'Input', show: false },
  { label: 'VOD视频ID', field: 'vodVideoId', component: 'Input', show: false },
  { label: '对象键', field: 'objectKey', component: 'Input', show: false },
  { label: '存储类型', field: 'storageType', component: 'Input', show: false },
  {
    field: 'title',
    label: '视频标题',
    component: 'Input',
    required: true,
    componentProps: { maxlength: 100, placeholder: '请输入视频标题' },
  },
  {
    field: 'coverUrl',
    label: '封面图',
    component: 'JImageUpload',
    helpMessage: '从本地上传，复用 JEECG 文件上传',
    componentProps: {
      fileMax: 1,
      text: '上传封面',
      listType: 'picture-card',
      bizPath: 'mianshi/video',
    },
  },
  {
    field: 'videoUrl',
    label: '视频文件',
    component: 'Input',
    slot: 'videoUpload',
    helpMessage: 'RustFS 分片上传，支持断点续传',
  },
  {
    field: 'durationSec',
    label: '时长（秒）',
    component: 'InputNumber',
    componentProps: { min: 0, style: { width: '100%' } },
    colProps: { span: 8 },
  },
  {
    field: 'accessType',
    label: '访问权限',
    component: 'Select',
    defaultValue: 'FREE',
    componentProps: { options: ACCESS_OPTIONS },
    colProps: { span: 8 },
  },
  {
    field: 'status',
    label: '状态',
    component: 'Select',
    defaultValue: 1,
    componentProps: { options: STATUS_OPTIONS },
    colProps: { span: 8 },
  },
  {
    field: 'showLikeDislike',
    label: '显示赞踩数',
    component: 'Switch',
    defaultValue: 1,
    helpMessage: '关闭后前台不展示该视频的点赞/点踩数，也不能投票',
    componentProps: { checkedValue: 1, unCheckedValue: 0, checkedChildren: '显示', unCheckedChildren: '隐藏' },
    colProps: { span: 8 },
  },
  {
    field: 'summary',
    label: '简介',
    component: 'InputTextArea',
    componentProps: { rows: 3, maxlength: 500, showCount: true },
  },
];

export function listVideos(params) {
  return defHttp.get({ url: '/mianshi/video/list', params });
}

export function queryVideo(id: string) {
  return defHttp.get({ url: '/mianshi/video/queryById', params: { id } });
}

export function saveOrUpdateVideo(params, isUpdate: boolean) {
  return defHttp.post({ url: isUpdate ? '/mianshi/video/edit' : '/mianshi/video/add', params });
}

export function deleteVideo(id: string) {
  return defHttp.delete({ url: '/mianshi/video/delete', data: { id } }, { joinParamsToUrl: true });
}

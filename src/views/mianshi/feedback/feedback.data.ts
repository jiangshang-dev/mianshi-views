import { h } from 'vue';
import { Tag } from 'ant-design-vue';
import { BasicColumn, FormSchema } from '/@/components/Table';
import { dateUtil } from '/@/utils/dateUtil';

export const FEEDBACK_TYPES = [
  { label: '功能建议', value: '功能建议' },
  { label: '性能问题', value: '性能问题' },
  { label: '内容报错', value: '内容报错' },
  { label: '积分/签到', value: '积分/签到' },
  { label: '其他问题', value: '其他问题' },
];

export const columns: BasicColumn[] = [
  { title: '类型', dataIndex: 'feedbackType', width: 110 },
  { title: '内容', dataIndex: 'content', ellipsis: true },
  { title: '联系方式', dataIndex: 'contact', width: 140 },
  { title: '用户昵称', dataIndex: 'userNickname', width: 120 },
  { title: '用户ID', dataIndex: 'userId', width: 160 },
  {
    title: '状态',
    dataIndex: 'status',
    width: 90,
    align: 'center',
    customRender: ({ text }) => {
      const pending = Number(text) !== 1;
      return h(Tag, { color: pending ? 'orange' : 'green' }, () => (pending ? '待处理' : '已处理'));
    },
  },
  {
    title: '提交时间',
    dataIndex: 'createTime',
    width: 170,
    customRender: ({ text }) => (text ? dateUtil(Number(text)).format('YYYY-MM-DD HH:mm:ss') : ''),
  },
];

export const searchFormSchema: FormSchema[] = [
  {
    field: 'feedbackType',
    label: '类型',
    component: 'Select',
    colProps: { span: 6 },
    componentProps: {
      options: FEEDBACK_TYPES,
      allowClear: true,
    },
  },
  {
    field: 'status',
    label: '状态',
    component: 'Select',
    colProps: { span: 6 },
    componentProps: {
      options: [
        { label: '待处理', value: 0 },
        { label: '已处理', value: 1 },
      ],
      allowClear: true,
    },
  },
];

import { h } from 'vue';
import { BasicColumn, FormSchema } from '/@/components/Table';

export const columns: BasicColumn[] = [
  { title: '用户', dataIndex: 'userId', width: 160 },
  { title: '序号', dataIndex: 'seq', width: 70 },
  { title: '面试官原话', dataIndex: 'questionText', width: 280 },
  { title: '你可以这样说', dataIndex: 'answerText', width: 320 },
  { title: '来源', dataIndex: 'source', width: 80 },
  { title: '状态', dataIndex: 'status', width: 80 },
  { title: '耗时ms', dataIndex: 'latencyMs', width: 90 },
  {
    title: '原声',
    dataIndex: 'audioUrl',
    width: 230,
    customRender: ({ text }) => {
      if (!text) {
        return '暂无';
      }
      return h('audio', {
        src: text,
        controls: true,
        preload: 'none',
        style: { width: '210px', height: '32px' },
      });
    },
  },
  {
    title: '原声时长',
    dataIndex: 'audioMs',
    width: 90,
    customRender: ({ text }) => {
      const ms = Number(text);
      if (!ms || ms <= 0) {
        return '-';
      }
      return `${Math.round(ms / 1000)}秒`;
    },
  },
  { title: '时间', dataIndex: 'createTime', width: 170 },
];

export const searchFormSchema: FormSchema[] = [
  { field: 'userId', label: '用户ID', component: 'Input', colProps: { span: 6 } },
  { field: 'status', label: '状态', component: 'Input', colProps: { span: 6 } },
  { field: 'source', label: '来源', component: 'Input', colProps: { span: 6 } },
];

import { h } from 'vue';
import { BasicColumn, FormSchema } from '/@/components/Table';
import { useMessage } from '/@/hooks/web/useMessage';
import JSwitch from '/@/components/Form/src/jeecg/components/JSwitch.vue';
import { saveOrUpdate } from './categoryGroup.api';

export const columns: BasicColumn[] = [
  {
    title: '分区编码',
    dataIndex: 'name',
    width: 120,
  },
  {
    title: 'App 标题',
    dataIndex: 'title',
    width: 140,
  },
  {
    title: '配色',
    dataIndex: 'bgColor',
    width: 160,
    customRender: ({ record }) => {
      const bg = record.bgColor || '#F3F4F6';
      const fg = record.textColor || '#374151';
      return h(
        'span',
        {
          style: {
            display: 'inline-block',
            padding: '2px 10px',
            borderRadius: '12px',
            background: bg,
            color: fg,
            fontSize: '12px',
          },
        },
        record.title || record.name,
      );
    },
  },
  {
    title: '排序',
    dataIndex: 'orderNum',
    width: 80,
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
              createMessage.success(val === 1 ? '已启用' : '已停用');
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
    field: 'name',
    label: '分区编码',
    component: 'Input',
    colProps: { span: 6 },
  },
  {
    field: 'title',
    label: '标题',
    component: 'Input',
    colProps: { span: 6 },
  },
];

export const formSchema: FormSchema[] = [
  {
    field: 'id',
    label: '主键',
    component: 'Input',
    show: false,
  },
  {
    field: 'name',
    label: '分区编码',
    component: 'Input',
    required: true,
    helpMessage: '写入分类的类型字段，如 技能 / 公司 / 专项。新增后分类和 App 都能直接选到，不用改代码',
  },
  {
    field: 'title',
    label: 'App 标题',
    component: 'Input',
    required: true,
    helpMessage: '首页分区标题，如 热门技能、公司题库',
  },
  {
    field: 'bgColor',
    label: '标签底色',
    component: 'Input',
    defaultValue: '#FFEDD5',
    helpMessage: '十六进制，如 #FFEDD5',
  },
  {
    field: 'textColor',
    label: '文字颜色',
    component: 'Input',
    defaultValue: '#9A3412',
    helpMessage: '十六进制，如 #9A3412',
  },
  {
    field: 'orderNum',
    label: '排序',
    component: 'InputNumber',
    defaultValue: 10,
    helpMessage: '数字越小越靠前',
    componentProps: { min: 0 },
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
  {
    field: 'remark',
    label: '备注',
    component: 'Input',
  },
];

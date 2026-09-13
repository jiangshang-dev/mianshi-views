import { h } from 'vue';
import { BasicColumn, FormSchema } from '/@/components/Table';
import { useMessage } from '/@/hooks/web/useMessage';
import JSwitch from '/@/components/Form/src/jeecg/components/JSwitch.vue';
import { saveOrUpdate } from './mallCategory.api';

export const columns: BasicColumn[] = [
  { title: '名称', dataIndex: 'name', width: 160 },
  { title: '图标', dataIndex: 'icon', width: 80 },
  { title: '排序', dataIndex: 'sortNo', width: 80 },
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
              createMessage.success(val === 1 ? '已上架' : '已下架');
            })
            .catch(() => createMessage.error('状态更新失败'));
        },
      });
    },
  },
  { title: '备注', dataIndex: 'remark' },
];

export const searchFormSchema: FormSchema[] = [
  { field: 'name', label: '名称', component: 'Input', colProps: { span: 6 } },
];

export const formSchema: FormSchema[] = [
  { field: 'id', label: '主键', component: 'Input', show: false },
  { field: 'name', label: '名称', component: 'Input', required: true },
  { field: 'icon', label: '图标', component: 'Input', helpMessage: '可用 emoji，如 👑 📁 🎁' },
  { field: 'sortNo', label: '排序', component: 'InputNumber', defaultValue: 0, componentProps: { min: 0 } },
  {
    field: 'status',
    label: '状态',
    component: 'JSwitch',
    defaultValue: 1,
    componentProps: { options: [1, 0] },
  },
  { field: 'remark', label: '备注', component: 'Input' },
];

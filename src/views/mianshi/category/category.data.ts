import { h } from 'vue';
import { BasicColumn, FormSchema } from '/@/components/Table';
import { getFileAccessHttpUrl } from '/@/utils/common/compUtils';
import { useMessage } from '/@/hooks/web/useMessage';
import JSwitch from '/@/components/Form/src/jeecg/components/JSwitch.vue';
import { isUploadedIcon, saveOrUpdate } from './category.api';
import { listAllGroups } from '../categoryGroup/categoryGroup.api';

const groupSelectProps = {
  api: listAllGroups,
  labelField: 'label',
  valueField: 'value',
  immediate: true,
  placeholder: '从「分类分区」读取，新增分区后这里自动出现',
};

export const columns: BasicColumn[] = [
  {
    title: '分类ID',
    dataIndex: 'id',
    width: 160,
  },
  {
    title: '名称',
    dataIndex: 'name',
    width: 120,
  },
  {
    title: '图标',
    dataIndex: 'icon',
    width: 80,
    customRender: ({ text }) => {
      if (isUploadedIcon(text)) {
        return h('img', {
          src: getFileAccessHttpUrl(text),
          style: { width: '28px', height: '28px', objectFit: 'contain' },
        });
      }
      return text || '📘';
    },
  },
  {
    title: '类型',
    dataIndex: 'groupName',
    width: 120,
  },
  {
    title: '排序',
    dataIndex: 'orderNum',
    width: 80,
  },
  {
    title: '题目数',
    dataIndex: 'articleCount',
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
    field: 'name',
    label: '名称',
    component: 'Input',
    colProps: { span: 6 },
  },
  {
    field: 'groupName',
    label: '类型',
    component: 'ApiSelect',
    colProps: { span: 6 },
    componentProps: groupSelectProps,
  },
];

export const formSchema: FormSchema[] = [
  {
    field: 'id',
    label: '分类ID',
    component: 'Input',
    show: false,
  },
  {
    field: 'name',
    label: '名称',
    component: 'Input',
    required: true,
    helpMessage: 'App 上展示的分类名，如 Java、Redis',
  },
  {
    field: 'icon',
    label: '图标',
    component: 'JImageUpload',
    helpMessage: '上传后在 App 分类卡片上显示',
    componentProps: {
      fileMax: 1,
      text: '上传图标',
      listType: 'picture-card',
      bizPath: 'mianshi/category',
    },
  },
  {
    field: 'groupName',
    label: '类型',
    component: 'ApiSelect',
    defaultValue: '技能',
    required: true,
    helpMessage: '对应「分类分区」。新分区在分区管理里加，这里不用改代码',
    componentProps: groupSelectProps,
  },
  {
    field: 'orderNum',
    label: '排序',
    component: 'InputNumber',
    defaultValue: 0,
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
    field: 'source',
    label: '来源',
    component: 'Input',
    defaultValue: 'remote_api',
    show: false,
  },
  {
    field: 'path',
    label: '路径',
    component: 'Input',
    show: false,
  },
  {
    field: 'articleCount',
    label: '题目数',
    component: 'InputNumber',
    defaultValue: 0,
    show: false,
  },
];

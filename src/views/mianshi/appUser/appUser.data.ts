import { h } from 'vue';
import { BasicColumn, FormSchema } from '/@/components/Table';
import { dateUtil } from '/@/utils/dateUtil';
import { render } from '/@/utils/common/renderUtils';
import { useMessage } from '/@/hooks/web/useMessage';
import JSwitch from '/@/components/Form/src/jeecg/components/JSwitch.vue';
import { saveOrUpdate } from './appUser.api';

const STATUS_ON = 1;
const STATUS_OFF = 0;

const CLIENT_SOURCE_OPTIONS = [
  { label: '鸿蒙', value: 'harmony' },
  { label: 'iOS', value: 'ios' },
  { label: 'Android', value: 'android' },
];

function sourceLabel(text: string) {
  if (!text) {
    return '-';
  }
  const hit = CLIENT_SOURCE_OPTIONS.find((item) => item.value === text);
  return hit ? hit.label : text;
}

export const columns: BasicColumn[] = [
  {
    title: '头像',
    dataIndex: 'avatar',
    width: 80,
    align: 'center',
    customRender: ({ text }) => render.renderImage({ text }),
  },
  {
    title: '用户名',
    dataIndex: 'username',
    width: 180,
  },
  {
    title: '昵称',
    dataIndex: 'nickname',
    width: 140,
  },
  {
    title: '手机号',
    dataIndex: 'phone',
    width: 120,
  },
  {
    title: '注册来源',
    dataIndex: 'registerSource',
    width: 100,
    align: 'center',
    customRender: ({ text }) => sourceLabel(text),
  },
  {
    title: '最近登录端',
    dataIndex: 'clientSource',
    width: 110,
    align: 'center',
    customRender: ({ text }) => sourceLabel(text),
  },
  {
    title: '登录设备',
    dataIndex: 'loginDevice',
    width: 160,
  },
  {
    title: '登录IP',
    dataIndex: 'ipAddress',
    width: 140,
  },
  {
    title: '状态',
    dataIndex: 'status',
    width: 90,
    align: 'center',
    customRender: ({ text, record }) => {
      return h(JSwitch, {
        value: Number(text) === STATUS_ON ? STATUS_ON : STATUS_OFF,
        options: [STATUS_ON, STATUS_OFF],
        onChange: (val) => {
          const { createMessage } = useMessage();
          saveOrUpdate({ id: record.id, status: val }, true)
            .then(() => {
              record.status = val;
              createMessage.success(val === STATUS_ON ? '已启用' : '已禁用');
            })
            .catch(() => {
              createMessage.error('状态更新失败');
            });
        },
      });
    },
  },
  {
    title: 'AI开关',
    dataIndex: 'aiEnabled',
    width: 90,
    align: 'center',
    customRender: ({ text, record }) => {
      return h(JSwitch, {
        value: Number(text) === STATUS_OFF ? STATUS_OFF : STATUS_ON,
        options: [STATUS_ON, STATUS_OFF],
        onChange: (val) => {
          const { createMessage } = useMessage();
          saveOrUpdate({ id: record.id, aiEnabled: val }, true)
            .then(() => {
              record.aiEnabled = val;
              if (val === STATUS_ON) {
                record.aiViolateCount = 0;
              }
              createMessage.success(val === STATUS_ON ? '已开启 AI' : '已关闭 AI');
            })
            .catch(() => {
              createMessage.error('AI开关更新失败');
            });
        },
      });
    },
  },
  {
    title: 'AI违规',
    dataIndex: 'aiViolateCount',
    width: 90,
    align: 'center',
    customRender: ({ text }) => (text == null || text === '' ? 0 : text),
  },
  {
    title: '评论开关',
    dataIndex: 'commentEnabled',
    width: 100,
    align: 'center',
    customRender: ({ text, record }) => {
      return h(JSwitch, {
        value: Number(text) === STATUS_OFF ? STATUS_OFF : STATUS_ON,
        options: [STATUS_ON, STATUS_OFF],
        onChange: (val) => {
          const { createMessage } = useMessage();
          saveOrUpdate({ id: record.id, commentEnabled: val }, true)
            .then(() => {
              record.commentEnabled = val;
              if (val === STATUS_ON) {
                record.commentViolateCount = 0;
              }
              createMessage.success(val === STATUS_ON ? '已开启评论' : '已关闭评论');
            })
            .catch(() => {
              createMessage.error('评论开关更新失败');
            });
        },
      });
    },
  },
  {
    title: '评论违规',
    dataIndex: 'commentViolateCount',
    width: 90,
    align: 'center',
    customRender: ({ text }) => (text == null || text === '' ? 0 : text),
  },
  {
    title: '创建时间',
    dataIndex: 'createTime',
    width: 170,
    customRender: ({ text }) => (text ? dateUtil(Number(text)).format('YYYY-MM-DD HH:mm:ss') : ''),
  },
];

export const searchFormSchema: FormSchema[] = [
  {
    field: 'username',
    label: '用户名',
    component: 'Input',
    colProps: { span: 6 },
  },
  {
    field: 'nickname',
    label: '昵称',
    component: 'Input',
    colProps: { span: 6 },
  },
  {
    field: 'phone',
    label: '手机号',
    component: 'Input',
    colProps: { span: 6 },
  },
  {
    field: 'registerSource',
    label: '注册来源',
    component: 'Select',
    colProps: { span: 6 },
    componentProps: {
      options: CLIENT_SOURCE_OPTIONS,
      allowClear: true,
      placeholder: '鸿蒙 / iOS',
    },
  },
  {
    field: 'clientSource',
    label: '最近登录端',
    component: 'Select',
    colProps: { span: 6 },
    componentProps: {
      options: CLIENT_SOURCE_OPTIONS,
      allowClear: true,
      placeholder: '鸿蒙 / iOS',
    },
  },
  {
    field: 'loginDevice',
    label: '登录设备',
    component: 'Input',
    colProps: { span: 6 },
  },
];

export const formSchema: FormSchema[] = [
  {
    label: '主键',
    field: 'id',
    component: 'Input',
    show: false,
  },
  {
    field: 'username',
    label: '用户名',
    component: 'Input',
    required: true,
  },
  {
    field: 'nickname',
    label: '昵称',
    component: 'Input',
  },
  {
    field: 'avatar',
    label: '头像',
    component: 'JImageUpload',
    componentProps: {
      fileMax: 1,
      text: '上传头像',
      listType: 'picture-card',
      bizPath: 'mianshi/avatar',
    },
  },
  {
    field: 'phone',
    label: '手机号',
    component: 'Input',
  },
  {
    field: 'registerSource',
    label: '注册来源',
    component: 'Select',
    componentProps: {
      options: CLIENT_SOURCE_OPTIONS,
      allowClear: true,
      placeholder: '鸿蒙 / iOS',
    },
  },
  {
    field: 'clientSource',
    label: '最近登录端',
    component: 'Select',
    componentProps: {
      options: CLIENT_SOURCE_OPTIONS,
      allowClear: true,
      placeholder: '鸿蒙 / iOS',
    },
  },
  {
    field: 'loginDevice',
    label: '登录设备',
    component: 'Input',
    componentProps: {
      placeholder: '如 HUAWEI Mate 60',
    },
  },
  {
    field: 'ipAddress',
    label: '登录IP',
    component: 'Input',
    dynamicDisabled: true,
  },
  {
    field: 'status',
    label: '状态',
    component: 'JSwitch',
    defaultValue: STATUS_ON,
    componentProps: {
      options: [STATUS_ON, STATUS_OFF],
    },
  },
  {
    field: 'aiEnabled',
    label: 'AI开关',
    component: 'JSwitch',
    defaultValue: STATUS_ON,
    componentProps: {
      options: [STATUS_ON, STATUS_OFF],
    },
  },
  {
    field: 'aiViolateCount',
    label: 'AI违规次数',
    component: 'InputNumber',
    dynamicDisabled: true,
    ifShow: ({ values }) => !!values.id,
  },
  {
    field: 'commentEnabled',
    label: '评论开关',
    component: 'JSwitch',
    defaultValue: STATUS_ON,
    componentProps: {
      options: [STATUS_ON, STATUS_OFF],
    },
  },
  {
    field: 'commentViolateCount',
    label: '评论违规次数',
    component: 'InputNumber',
    dynamicDisabled: true,
    ifShow: ({ values }) => !!values.id,
  },
];

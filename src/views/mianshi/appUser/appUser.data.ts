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

export const MEMBER_PLAN_OPTIONS = [
  { label: '七天会员', value: 'week', days: 7 },
  { label: '月会员', value: 'month', days: 30 },
  { label: '季会员', value: 'quarter', days: 90 },
  { label: '年会员', value: 'year', days: 365 },
  { label: '永久会员', value: 'lifetime', days: 0 },
];

function planLabel(code?: string, expire?: number) {
  if (!code) {
    return '';
  }
  if (/^d\d+$/.test(code)) {
    return `${code.slice(1)}天体验会员`;
  }
  if (code === 'week') {
    const r = remainDays(expire);
    if (r > 0 && r < 7) {
      return `${r}天体验会员`;
    }
  }
  if (code === 'mall' || code === 'lifetime') {
    const r = remainDays(expire);
    if (expire && Number(expire) > 0 && r > 0) {
      if (r < 7) {
        return `${r}天体验会员`;
      }
      if (r < 30) {
        return '七天会员';
      }
      if (r < 90) {
        return '月会员';
      }
      if (r < 365) {
        return '季会员';
      }
      return '年会员';
    }
  }
  const hit = MEMBER_PLAN_OPTIONS.find((item) => item.value === code);
  return hit ? hit.label : code;
}

function planDays(code?: string) {
  const hit = MEMBER_PLAN_OPTIONS.find((item) => item.value === code);
  return hit ? hit.days : 0;
}

function remainDays(expire?: number) {
  const end = Number(expire);
  if (!end) {
    return 0;
  }
  const ms = end - Date.now();
  if (ms <= 0) {
    return 0;
  }
  return Math.ceil(ms / 86400000);
}

export function isMemberActive(record: { memberStatus?: number; memberExpireTime?: number }) {
  if (Number(record?.memberStatus) !== 1) {
    return false;
  }
  const expire = Number(record?.memberExpireTime);
  if (!expire) {
    return true;
  }
  return expire > Date.now();
}

export function memberExpireForPlan(code: string, current?: number) {
  const days = planDays(code);
  if (days <= 0) {
    return 0;
  }
  const now = Date.now();
  if (current && Number(current) > now) {
    return Number(current);
  }
  return now + days * 24 * 60 * 60 * 1000;
}

export function memberLevelText(record: {
  memberStatus?: number;
  memberPlanCode?: string;
  memberExpireTime?: number;
}) {
  const expire = Number(record?.memberExpireTime);
  const name = planLabel(record?.memberPlanCode, expire);
  if (!name && Number(record?.memberStatus) !== 1) {
    return '非会员';
  }
  if (isMemberActive(record)) {
    if (!expire) {
      return name || '永久会员';
    }
    const timedName = name || '会员';
    return `${timedName} · 至 ${dateUtil(expire).format('YYYY-MM-DD')}`;
  }
  if (name) {
    return `${name}（已过期）`;
  }
  return '非会员';
}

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
    title: '积分',
    dataIndex: 'points',
    width: 90,
    align: 'center',
    customRender: ({ text }) => (text == null || text === '' ? 0 : text),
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
    title: '会员开关',
    dataIndex: 'memberStatus',
    width: 100,
    align: 'center',
    customRender: ({ record }) => {
      const on = isMemberActive(record);
      return h(JSwitch, {
        value: on ? STATUS_ON : STATUS_OFF,
        options: [STATUS_ON, STATUS_OFF],
        onChange: (val) => {
          const { createMessage } = useMessage();
          if (val === STATUS_ON) {
            const planCode = record.memberPlanCode || 'lifetime';
            const expire = memberExpireForPlan(planCode, record.memberExpireTime);
            saveOrUpdate(
              { id: record.id, memberStatus: 1, memberPlanCode: planCode, memberExpireTime: expire },
              true,
            )
              .then(() => {
                record.memberStatus = 1;
                record.memberPlanCode = planCode;
                record.memberExpireTime = expire;
                createMessage.success('已开通会员，AI 功能生效');
              })
              .catch(() => {
                createMessage.error('会员开关更新失败');
              });
            return;
          }
          saveOrUpdate({ id: record.id, memberStatus: 0 }, true)
            .then(() => {
              record.memberStatus = 2;
              createMessage.success('已关闭会员');
            })
            .catch(() => {
              createMessage.error('会员开关更新失败');
            });
        },
      });
    },
  },
  {
    title: '会员等级',
    dataIndex: 'memberPlanCode',
    width: 150,
    customRender: ({ record }) => memberLevelText(record),
  },
  {
    title: 'AI开关(需会员)',
    dataIndex: 'aiEnabled',
    width: 110,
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
              createMessage.success(val === STATUS_ON ? '已开启 AI（需会员）' : '已关闭 AI');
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
    title: '专栏评论',
    dataIndex: 'blogCommentEnabled',
    width: 100,
    align: 'center',
    customRender: ({ text, record }) => {
      return h(JSwitch, {
        value: Number(text) === STATUS_OFF ? STATUS_OFF : STATUS_ON,
        options: [STATUS_ON, STATUS_OFF],
        onChange: (val) => {
          const { createMessage } = useMessage();
          saveOrUpdate({ id: record.id, blogCommentEnabled: val }, true)
            .then(() => {
              record.blogCommentEnabled = val;
              if (val === STATUS_ON) {
                record.blogViolateCount = 0;
              }
              createMessage.success(val === STATUS_ON ? '已开启专栏评论' : '已关闭专栏评论');
            })
            .catch(() => {
              createMessage.error('专栏评论开关更新失败');
            });
        },
      });
    },
  },
  {
    title: '专栏违规',
    dataIndex: 'blogViolateCount',
    width: 90,
    align: 'center',
    customRender: ({ text }) => (text == null || text === '' ? 0 : text),
  },
  {
    title: '广场发帖',
    dataIndex: 'forumPostEnabled',
    width: 100,
    align: 'center',
    customRender: ({ text, record }) => {
      return h(JSwitch, {
        value: Number(text) === STATUS_OFF ? STATUS_OFF : STATUS_ON,
        options: [STATUS_ON, STATUS_OFF],
        onChange: (val) => {
          const { createMessage } = useMessage();
          saveOrUpdate({ id: record.id, forumPostEnabled: val }, true)
            .then(() => {
              record.forumPostEnabled = val;
              if (val === STATUS_ON) {
                record.forumViolateCount = 0;
              }
              createMessage.success(val === STATUS_ON ? '已开启广场发帖' : '已关闭广场发帖');
            })
            .catch(() => {
              createMessage.error('广场发帖开关更新失败');
            });
        },
      });
    },
  },
  {
    title: '广场违规',
    dataIndex: 'forumViolateCount',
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
    field: 'memberStatus',
    label: '会员',
    component: 'Select',
    colProps: { span: 6 },
    componentProps: {
      options: [
        { label: '有效会员', value: 1 },
        { label: '非会员/已过期', value: 0 },
      ],
      allowClear: true,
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
    field: 'points',
    label: '积分',
    component: 'InputNumber',
    dynamicDisabled: true,
    ifShow: ({ values }) => !!values.id,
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
    field: 'memberStatus',
    label: '会员开关',
    component: 'JSwitch',
    defaultValue: STATUS_OFF,
    componentProps: {
      options: [STATUS_ON, STATUS_OFF],
    },
    helpMessage: '打开后该用户按会员身份使用 AI；关闭则 AI 需重新开通会员',
  },
  {
    field: 'memberPlanCode',
    label: '会员等级',
    component: 'Select',
    defaultValue: 'lifetime',
    componentProps: {
      options: MEMBER_PLAN_OPTIONS,
      allowClear: false,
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
    helpMessage: '账号级禁用。即便会员有效，关闭后也不能用 AI',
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
  {
    field: 'blogCommentEnabled',
    label: '专栏评论开关',
    component: 'JSwitch',
    defaultValue: STATUS_ON,
    componentProps: {
      options: [STATUS_ON, STATUS_OFF],
    },
    helpMessage: '关闭后该用户不能在专栏文章下评论',
  },
  {
    field: 'blogViolateCount',
    label: '专栏违规次数',
    component: 'InputNumber',
    dynamicDisabled: true,
    ifShow: ({ values }) => !!values.id,
  },
  {
    field: 'forumPostEnabled',
    label: '广场发帖开关',
    component: 'JSwitch',
    defaultValue: STATUS_ON,
    componentProps: {
      options: [STATUS_ON, STATUS_OFF],
    },
    helpMessage: '关闭后该用户不能发主帖也不能回帖',
  },
  {
    field: 'forumViolateCount',
    label: '广场违规次数',
    component: 'InputNumber',
    dynamicDisabled: true,
    ifShow: ({ values }) => !!values.id,
  },
];

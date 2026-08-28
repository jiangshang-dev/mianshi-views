<template>
  <div>
    <a-card title="发送站内信" :bordered="false">
      <a-alert
        type="info"
        show-icon
        style="margin-bottom: 16px"
        message="不走系统推送，用户打开 App「设置 → 站内信」即可看到。可发给全部用户，或勾选指定 App 用户。"
      />
      <a-form :model="form" layout="vertical">
        <a-form-item label="标题" required>
          <a-input v-model:value="form.title" :maxlength="40" placeholder="例如：题库更新说明" />
        </a-form-item>
        <a-form-item label="内容" required>
          <a-textarea v-model:value="form.content" :rows="4" :maxlength="2000" placeholder="纯文本即可" />
        </a-form-item>
        <a-form-item label="发送范围" required>
          <a-radio-group v-model:value="form.targetType">
            <a-radio value="ALL">全部用户</a-radio>
            <a-radio value="USERS">指定用户</a-radio>
          </a-radio-group>
        </a-form-item>
        <a-form-item v-if="form.targetType === 'USERS'" label="选择用户" required>
          <a-select
            v-model:value="form.userIds"
            mode="multiple"
            show-search
            :filter-option="false"
            :options="userOptions"
            placeholder="输入昵称或用户名搜索"
            @search="searchUsers"
          />
        </a-form-item>
        <a-button type="primary" :loading="sending" @click="handleSend">发送</a-button>
      </a-form>
    </a-card>
    <a-card title="发送记录" :bordered="false" style="margin-top: 12px">
      <BasicTable @register="registerTable" />
    </a-card>
  </div>
</template>
<script lang="ts" name="mianshi-inbox" setup>
  import { onMounted, reactive, ref } from 'vue';
  import { message } from 'ant-design-vue';
  import { BasicTable } from '/@/components/Table';
  import { useListPage } from '/@/hooks/system/useListPage';
  import { list as listUsers } from '../appUser/appUser.api';
  import { list, sendInbox } from './inbox.api';
  import { columns, searchFormSchema } from './inbox.data';

  const sending = ref(false);
  const userOptions = ref<{ label: string; value: string }[]>([]);
  const form = reactive({
    title: '',
    content: '',
    targetType: 'ALL',
    userIds: [] as string[],
  });

  const { tableContext } = useListPage({
    designScope: 'mianshi-inbox',
    tableProps: {
      title: '发送记录',
      api: list,
      columns,
      formConfig: { schemas: searchFormSchema },
      showIndexColumn: true,
      showActionColumn: false,
    },
  });
  const [registerTable, { reload }] = tableContext;

  onMounted(() => {
    searchUsers('');
  });

  async function searchUsers(keyword: string) {
    const page = await listUsers({ pageNo: 1, pageSize: 30, nickname: keyword });
    const records = page?.records || [];
    userOptions.value = records.map((item) => ({
      label: `${item.nickname || item.username || item.id}（${item.id}）`,
      value: String(item.id),
    }));
  }

  async function handleSend() {
    if (!form.title.trim() || !form.content.trim()) {
      message.warning('请填写标题和内容');
      return;
    }
    if (form.targetType === 'USERS' && !form.userIds.length) {
      message.warning('请选择用户');
      return;
    }
    sending.value = true;
    try {
      await sendInbox({
        title: form.title.trim(),
        content: form.content.trim(),
        targetType: form.targetType,
        userIds: form.targetType === 'USERS' ? form.userIds : [],
      });
      form.title = '';
      form.content = '';
      form.userIds = [];
      await reload();
    } finally {
      sending.value = false;
    }
  }
</script>

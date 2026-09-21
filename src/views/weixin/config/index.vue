<template>
  <a-card title="公众号配置">
    <a-alert
      style="margin-bottom: 16px"
      type="info"
      show-icon
      :message="form.source === 'tenant' ? '当前使用本租户自己的公众号' : '当前租户尚未配置公众号'"
      description="只显示并使用本租户保存的 AppID / AppSecret，不会看到其他租户的配置。"
    />
    <a-form :label-col="{ span: 5 }" :wrapper-col="{ span: 12 }" style="max-width: 720px">
      <a-form-item label="AppID">
        <a-input v-model:value="form.appId" placeholder="请填写本租户 AppID" />
      </a-form-item>
      <a-form-item label="AppSecret">
        <a-input v-model:value="form.appSecret" placeholder="请填写本租户 AppSecret" />
      </a-form-item>
      <a-form-item :wrapper-col="{ offset: 5 }">
        <a-space>
          <a-button type="primary" :loading="saving" @click="save(false)">保存</a-button>
          <a-button @click="save(true)">清空</a-button>
        </a-space>
      </a-form-item>
    </a-form>
  </a-card>
</template>
<script lang="ts" name="weixin-config" setup>
  import { onMounted, reactive, ref } from 'vue';
  import { useMessage } from '/@/hooks/web/useMessage';
  import { defHttp } from '/@/utils/http/axios';

  const { createMessage } = useMessage();
  const saving = ref(false);
  const form = reactive({
    appId: '',
    appSecret: '',
    secretSet: false,
    source: 'empty',
  });

  function apply(data: any) {
    form.appId = data?.appId || '';
    form.appSecret = data?.appSecret || '';
    form.secretSet = !!data?.secretSet;
    form.source = data?.source || 'empty';
  }

  async function load() {
    apply(await defHttp.get({ url: '/weixin/mp/config' }));
  }

  async function save(clearSecret: boolean) {
    saving.value = true;
    try {
      const data = await defHttp.post({
        url: '/weixin/mp/config',
        data: { appId: form.appId, appSecret: form.appSecret, clearSecret },
      });
      apply(data);
      createMessage.success(clearSecret ? '已清空本租户配置' : '已保存，仅对当前租户生效');
    } finally {
      saving.value = false;
    }
  }

  onMounted(load);
</script>

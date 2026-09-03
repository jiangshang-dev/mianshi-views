<template>
  <Card title="阅读规则">
    <a-form :label-col="{ span: 6 }" :wrapper-col="{ span: 10 }" style="max-width: 640px">
      <a-form-item label="阅读奖励积分">
        <a-input-number v-model:value="form.readPoints" :min="0" :precision="0" style="width: 200px" />
        <div class="text-secondary">同一用户同一篇文章只奖一次</div>
      </a-form-item>
      <a-form-item label="每日奖励上限">
        <a-input-number v-model:value="form.readDailyCap" :min="0" :precision="0" style="width: 200px" />
        <div class="text-secondary">每人每天最多奖励几次阅读积分</div>
      </a-form-item>
      <a-form-item label="VIP 预览字数">
        <a-input-number v-model:value="form.vipPreviewChars" :min="50" :precision="0" style="width: 200px" />
        <div class="text-secondary">文章未单独填预览时，按此字数截取正文</div>
      </a-form-item>
      <a-form-item :wrapper-col="{ offset: 6 }">
        <a-button type="primary" :loading="saving" @click="save">保存</a-button>
      </a-form-item>
    </a-form>
  </Card>
</template>
<script lang="ts" name="mianshi-blogSetting" setup>
  import { onMounted, reactive, ref } from 'vue';
  import { Card } from 'ant-design-vue';
  import { useMessage } from '/@/hooks/web/useMessage';
  import { defHttp } from '/@/utils/http/axios';

  const { createMessage } = useMessage();
  const saving = ref(false);
  const form = reactive({ readPoints: 5, readDailyCap: 10, vipPreviewChars: 400 });

  async function load() {
    const data = await defHttp.get({ url: '/mianshi/blogSetting' });
    form.readPoints = data?.readPoints ?? 5;
    form.readDailyCap = data?.readDailyCap ?? 10;
    form.vipPreviewChars = data?.vipPreviewChars ?? 400;
  }

  async function save() {
    saving.value = true;
    try {
      const data = await defHttp.post({ url: '/mianshi/blogSetting', data: { ...form } });
      form.readPoints = data?.readPoints ?? form.readPoints;
      form.readDailyCap = data?.readDailyCap ?? form.readDailyCap;
      form.vipPreviewChars = data?.vipPreviewChars ?? form.vipPreviewChars;
      createMessage.success('已保存阅读规则');
    } finally {
      saving.value = false;
    }
  }

  onMounted(load);
</script>

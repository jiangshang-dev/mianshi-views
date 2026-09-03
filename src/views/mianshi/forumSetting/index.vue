<template>
  <Card title="发帖规则">
    <a-form :label-col="{ span: 6 }" :wrapper-col="{ span: 10 }" style="max-width: 640px">
      <a-form-item label="发帖奖励积分">
        <a-input-number v-model:value="form.postPoints" :min="0" :precision="0" style="width: 200px" />
        <div class="text-secondary">仅主帖奖励，审核不通过不发积分；跟帖不奖</div>
      </a-form-item>
      <a-form-item :wrapper-col="{ offset: 6 }">
        <a-button type="primary" :loading="saving" @click="save">保存</a-button>
      </a-form-item>
    </a-form>
  </Card>
</template>
<script lang="ts" name="mianshi-forumSetting" setup>
  import { onMounted, reactive, ref } from 'vue';
  import { Card } from 'ant-design-vue';
  import { useMessage } from '/@/hooks/web/useMessage';
  import { defHttp } from '/@/utils/http/axios';

  const { createMessage } = useMessage();
  const saving = ref(false);
  const form = reactive({ postPoints: 3 });

  async function load() {
    const data = await defHttp.get({ url: '/mianshi/forumSetting' });
    form.postPoints = data?.postPoints ?? 3;
  }

  async function save() {
    saving.value = true;
    try {
      const data = await defHttp.post({ url: '/mianshi/forumSetting', data: { ...form } });
      form.postPoints = data?.postPoints ?? form.postPoints;
      createMessage.success('已保存发帖规则');
    } finally {
      saving.value = false;
    }
  }

  onMounted(load);
</script>

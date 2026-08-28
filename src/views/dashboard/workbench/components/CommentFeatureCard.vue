<template>
  <Card title="评论区开关" v-bind="$attrs">
    <div class="flex items-center justify-between">
      <div class="pr-4">
        <div class="text-lg">App 评论区</div>
        <div class="text-secondary mt-1">打开后题目详情显示评论；关闭则整块隐藏，用户看不到评论区</div>
      </div>
      <a-switch
        :checked="enabled"
        :loading="saving"
        checked-children="开"
        un-checked-children="关"
        @change="onChange"
      />
    </div>
  </Card>
</template>
<script lang="ts" setup>
  import { onMounted, ref } from 'vue';
  import { Card } from 'ant-design-vue';
  import { useMessage } from '/@/hooks/web/useMessage';
  import { getCoAppFeature, saveCoAppFeature } from '../../mianshiDashboard.api';

  defineProps({
    loading: Boolean,
  });

  const { createMessage } = useMessage();
  const enabled = ref(true);
  const saving = ref(false);

  async function load() {
    try {
      const data = await getCoAppFeature();
      enabled.value = data?.commentEnabled !== false;
    } catch (_e) {
      enabled.value = true;
    }
  }

  async function onChange(checked: boolean) {
    const prev = enabled.value;
    enabled.value = checked;
    saving.value = true;
    try {
      const data = await saveCoAppFeature({ commentEnabled: checked });
      enabled.value = data?.commentEnabled !== false;
      createMessage.success(enabled.value ? '已开启 App 评论区' : '已关闭 App 评论区');
    } catch (_e) {
      enabled.value = prev;
      createMessage.error('评论区开关更新失败');
    } finally {
      saving.value = false;
    }
  }

  onMounted(load);
</script>

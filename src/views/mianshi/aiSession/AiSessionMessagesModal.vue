<template>
  <BasicModal
    v-bind="$attrs"
    @register="registerModal"
    title="对话明细"
    :width="1200"
    :showOkBtn="false"
    cancelText="关闭"
  >
    <div v-if="loading" class="py-8 text-center text-gray-400">加载中…</div>
    <div v-else-if="messages.length === 0" class="py-8 text-center text-gray-400">暂无对话内容</div>
    <div v-else class="msg-scroll">
      <div class="mb-3 text-gray-500">
        {{ meta.scene || '会话' }} · {{ meta.username || meta.userId }} · {{ meta.questionTitle }}
        <div v-if="sessionTrace" class="mt-1 text-xs text-gray-400">{{ sessionTrace }}</div>
      </div>
      <div
        v-for="item in messages"
        :key="item.id"
        class="mb-3 rounded-lg p-3"
        :class="item.role === 'user' ? 'bg-blue-50' : 'bg-gray-50'"
      >
        <div class="mb-1 flex justify-between text-xs text-gray-500">
          <span>{{ item.role === 'user' ? '用户提问' : 'AI 回复' }}</span>
          <span>{{ item.createTime }}</span>
        </div>
        <div v-if="item.role === 'user' && messageTrace(item)" class="mb-1 text-xs text-gray-400">
          {{ messageTrace(item) }}
        </div>
        <pre v-if="item.role === 'user'" class="m-0 whitespace-pre-wrap break-words text-sm text-gray-800">{{ item.content }}</pre>
        <div v-else class="ai-md">
          <MarkdownViewer :value="item.content || ''" />
        </div>
      </div>
    </div>
  </BasicModal>
</template>
<script lang="ts" setup>
  import { computed, ref } from 'vue';
  import { BasicModal, useModalInner } from '/@/components/Modal';
  import { MarkdownViewer } from '/@/components/Markdown';
  import { listMessages } from './aiSession.api';

  const loading = ref(false);
  const messages = ref<any[]>([]);
  const meta = ref<Record<string, any>>({});

  const messageTrace = (item: Record<string, any>) => {
    return [item?.userDevice, item?.ipAddress].filter((v) => !!v).join(' · ');
  };

  const sessionTrace = computed(() => {
    const fromMeta = [meta.value.userDevice, meta.value.ipAddress].filter((v) => !!v).join(' · ');
    if (fromMeta) {
      return fromMeta;
    }
    const hit = messages.value.find((item) => item.userDevice || item.ipAddress);
    return hit ? messageTrace(hit) : '';
  });

  const [registerModal, { setModalProps }] = useModalInner(async (data) => {
    meta.value = data?.record || {};
    messages.value = [];
    loading.value = true;
    setModalProps({ confirmLoading: false });
    try {
      const list = await listMessages(data.record.id);
      messages.value = list || [];
    } finally {
      loading.value = false;
    }
  });
</script>
<style scoped lang="less">
  .msg-scroll {
    max-height: 72vh;
    overflow-y: auto;
    padding-right: 8px;
  }

  .ai-md {
    font-size: 14px;
    color: #1f2937;
    line-height: 1.7;

    :deep(.markdown-viewer),
    :deep(.vditor-reset) {
      font-size: 14px;
      line-height: 1.7;
    }

    :deep(p) {
      margin: 0.4em 0;
    }

    :deep(h1),
    :deep(h2),
    :deep(h3),
    :deep(h4) {
      margin: 0.8em 0 0.4em;
      font-weight: 600;
    }

    :deep(ul),
    :deep(ol) {
      margin: 0.4em 0;
      padding-left: 1.5em;
    }

    :deep(li) {
      margin: 0.2em 0;
    }

    :deep(strong) {
      font-weight: 600;
    }

    :deep(code) {
      padding: 0.1em 0.35em;
      border-radius: 4px;
      background: #e5e7eb;
      font-size: 13px;
    }

    :deep(pre) {
      margin: 0.6em 0;
      padding: 10px 12px;
      overflow-x: auto;
      border-radius: 8px;
      background: #111827;
      color: #f9fafb;
    }

    :deep(pre code) {
      padding: 0;
      background: transparent;
      color: inherit;
    }

    :deep(blockquote) {
      margin: 0.6em 0;
      padding: 0 0.8em;
      color: #4b5563;
      border-left: 3px solid #d1d5db;
    }

    :deep(table) {
      width: 100%;
      margin: 0.6em 0;
      border-collapse: collapse;
    }

    :deep(th),
    :deep(td) {
      padding: 6px 10px;
      border: 1px solid #e5e7eb;
    }
  }
</style>

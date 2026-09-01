<template>
  <a-modal
    :open="open"
    :title="modalTitle"
    :width="880"
    :maskClosable="false"
    :destroyOnClose="true"
    :confirmLoading="running"
    okText="插入"
    cancelText="丢弃"
    :okButtonProps="{ disabled: !canInsert }"
    @ok="handleInsert"
    @cancel="handleDiscard"
  >
    <div class="polish-hint">
      绿底是新增或改写，红底删除线是原文被拿掉的行。确认后把润色稿写回编辑器，不点插入则丢弃。
    </div>
    <div v-if="thinking" class="polish-think">
      <div class="polish-think-title">思考中</div>
      <pre class="polish-pre">{{ thinking }}</pre>
    </div>
    <div v-if="errorText" class="polish-error">{{ errorText }}</div>
    <div v-if="running && !diffRows.length" class="polish-stream">
      <div class="polish-stream-title">正在输出润色稿</div>
      <pre class="polish-pre">{{ polished || '…' }}</pre>
    </div>
    <div v-if="diffRows.length" class="polish-diff">
      <div v-for="(row, idx) in diffRows" :key="idx" class="polish-line" :class="'is-' + row.kind">
        <span class="polish-mark">{{ markOf(row.kind) }}</span>
        <span class="polish-text">{{ row.text || ' ' }}</span>
      </div>
    </div>
  </a-modal>
</template>

<script lang="ts" setup>
  import { computed, ref, watch } from 'vue';
  import { useMessage } from '/@/hooks/web/useMessage';
  import { useUserStore } from '/@/store/modules/user';
  import { streamPolish, type PolishFieldType } from './question.api';
  import { diffLines, unwrapMarkdown, type DiffRow } from './polishDiff';

  const props = defineProps<{
    open: boolean;
    fieldType: PolishFieldType;
    title?: string;
    categoryName?: string;
    questionId?: string;
    original: string;
  }>();

  const emit = defineEmits<{
    (e: 'update:open', v: boolean): void;
    (e: 'insert', text: string): void;
  }>();

  const { createMessage } = useMessage();
  const userStore = useUserStore();
  const running = ref(false);
  const polished = ref('');
  const thinking = ref('');
  const errorText = ref('');
  const diffRows = ref<DiffRow[]>([]);
  let abort: AbortController | null = null;

  const modalTitle = computed(() => (props.fieldType === 'interviewAnswer' ? 'AI 润色 · 面试回答' : 'AI 润色 · 标准答案'));
  const canInsert = computed(() => !running.value && !!polished.value && !errorText.value);

  watch(
    () => props.open,
    (open) => {
      if (open) {
        startPolish();
      } else {
        stopPolish();
      }
    }
  );

  function markOf(kind: DiffRow['kind']) {
    if (kind === 'add') {
      return '+';
    }
    if (kind === 'del') {
      return '-';
    }
    return ' ';
  }

  async function startPolish() {
    stopPolish();
    polished.value = '';
    thinking.value = '';
    errorText.value = '';
    diffRows.value = [];
    if (!String(props.original || '').trim()) {
      errorText.value = '当前编辑器没有正文，先写一点再润色。';
      return;
    }
    abort = new AbortController();
    running.value = true;
    try {
      await streamPolish(
        {
          fieldType: props.fieldType,
          title: props.title,
          categoryName: props.categoryName,
          questionId: props.questionId,
          content: props.original,
          userId: userStore.getUserInfo?.username,
        },
        {
          signal: abort.signal,
          onChunk: (chunk) => {
            if (chunk.type === 'think_delta') {
              thinking.value = chunk.thinking || thinking.value + (chunk.delta || '');
              return;
            }
            if (chunk.type === 'think_end') {
              thinking.value = chunk.thinking || thinking.value;
              return;
            }
            if (chunk.type === 'delta') {
              polished.value = unwrapMarkdown(chunk.markdown || polished.value + (chunk.delta || ''));
              return;
            }
            if (chunk.type === 'done') {
              polished.value = unwrapMarkdown(chunk.markdown || polished.value);
              diffRows.value = diffLines(props.original, polished.value);
              return;
            }
            if (chunk.type === 'error') {
              errorText.value = chunk.delta || chunk.markdown || '润色失败';
            }
          },
        }
      );
      if (!errorText.value && polished.value && !diffRows.value.length) {
        polished.value = unwrapMarkdown(polished.value);
        diffRows.value = diffLines(props.original, polished.value);
      }
    } catch (e: any) {
      if (e?.name === 'AbortError') {
        return;
      }
      errorText.value = e?.message || '润色失败';
    } finally {
      running.value = false;
    }
  }

  function stopPolish() {
    abort?.abort();
    abort = null;
    running.value = false;
  }

  function handleInsert() {
    if (!canInsert.value) {
      return;
    }
    emit('insert', polished.value);
    emit('update:open', false);
    createMessage.success('已插入润色稿，保存题目后才会入库');
  }

  function handleDiscard() {
    stopPolish();
    emit('update:open', false);
  }
</script>

<style scoped>
  .polish-hint {
    margin-bottom: 10px;
    color: #666;
    font-size: 12px;
    line-height: 1.5;
  }
  .polish-think,
  .polish-stream,
  .polish-diff {
    max-height: 420px;
    overflow: auto;
    border: 1px solid #f0f0f0;
    border-radius: 6px;
    background: #fafafa;
    margin-bottom: 10px;
  }
  .polish-think-title,
  .polish-stream-title {
    padding: 8px 12px 0;
    font-size: 12px;
    color: #999;
  }
  .polish-pre {
    margin: 0;
    padding: 10px 12px 12px;
    white-space: pre-wrap;
    word-break: break-word;
    font-size: 13px;
    line-height: 1.6;
  }
  .polish-error {
    color: #cf1322;
    margin-bottom: 10px;
  }
  .polish-line {
    display: flex;
    gap: 8px;
    padding: 1px 10px;
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 13px;
    line-height: 1.65;
    white-space: pre-wrap;
    word-break: break-word;
  }
  .polish-mark {
    width: 12px;
    flex: none;
    color: #999;
  }
  .is-add {
    background: #f6ffed;
    color: #237804;
  }
  .is-del {
    background: #fff1f0;
    color: #a8071a;
    text-decoration: line-through;
  }
  .is-add .polish-mark,
  .is-del .polish-mark {
    color: inherit;
  }
</style>

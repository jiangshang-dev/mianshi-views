<template>
  <div class="polish-editor">
    <div class="polish-bar">
      <a-button type="link" size="small" @click="openPolish">AI 润色</a-button>
      <span class="polish-bar-hint">流式润色后对照差异，再选择插入或丢弃</span>
    </div>
    <JMarkdownEditor :value="value" :height="height" @update:value="onUpdate" />
    <QuestionPolishModal
      v-model:open="modalOpen"
      :field-type="fieldType"
      :title="title"
      :category-name="categoryName"
      :question-id="questionId"
      :original="value || ''"
      @insert="onInsert"
    />
  </div>
</template>

<script lang="ts" setup>
  import { ref } from 'vue';
  import { useMessage } from '/@/hooks/web/useMessage';
  import JMarkdownEditor from '/@/components/Form/src/jeecg/components/JMarkdownEditor.vue';
  import QuestionPolishModal from './QuestionPolishModal.vue';
  import type { PolishFieldType } from './question.api';

  const props = defineProps<{
    value?: string;
    height?: number;
    fieldType: PolishFieldType;
    title?: string;
    categoryName?: string;
    questionId?: string;
  }>();

  const emit = defineEmits<{
    (e: 'update:value', v: string): void;
    (e: 'change', v: string): void;
  }>();

  const { createMessage } = useMessage();
  const modalOpen = ref(false);

  function onUpdate(v: string) {
    emit('update:value', v);
    emit('change', v);
  }

  function openPolish() {
    if (!String(props.value || '').trim()) {
      createMessage.warning('先写一点正文再润色');
      return;
    }
    modalOpen.value = true;
  }

  function onInsert(text: string) {
    onUpdate(text);
  }
</script>

<style scoped>
  .polish-bar {
    display: flex;
    align-items: center;
    gap: 4px;
    margin-bottom: 6px;
  }
  .polish-bar-hint {
    color: #999;
    font-size: 12px;
  }
</style>

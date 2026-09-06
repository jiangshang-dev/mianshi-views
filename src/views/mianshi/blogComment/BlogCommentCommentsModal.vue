<template>
  <BasicModal v-bind="$attrs" @register="registerModal" :title="title" :width="820" :showOkBtn="false" cancelText="关闭">
    <BlogCommentTree v-if="articleId" :article-id="articleId" :article-title="articleTitle" @changed="emit('success')" />
  </BasicModal>
</template>
<script lang="ts" setup>
  import { ref } from 'vue';
  import { BasicModal, useModalInner } from '/@/components/Modal';
  import BlogCommentTree from './BlogCommentTree.vue';

  const emit = defineEmits(['success', 'register']);
  const articleId = ref('');
  const articleTitle = ref('');
  const title = ref('评论');

  const [registerModal] = useModalInner(async (data) => {
    const record = data?.record || {};
    articleId.value = record.id || '';
    articleTitle.value = record.title || '';
    title.value = articleTitle.value ? `「${articleTitle.value}」的评论` : '评论';
  });
</script>

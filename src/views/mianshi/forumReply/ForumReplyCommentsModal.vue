<template>
  <BasicModal v-bind="$attrs" @register="registerModal" :title="title" :width="820" :showOkBtn="false" cancelText="关闭">
    <ForumReplyTree v-if="postId" :post-id="postId" :post-title="postTitle" @changed="emit('success')" />
  </BasicModal>
</template>
<script lang="ts" setup>
  import { ref } from 'vue';
  import { BasicModal, useModalInner } from '/@/components/Modal';
  import ForumReplyTree from './ForumReplyTree.vue';

  const emit = defineEmits(['success', 'register']);
  const postId = ref('');
  const postTitle = ref('');
  const title = ref('评论');

  const [registerModal] = useModalInner(async (data) => {
    const record = data?.record || {};
    postId.value = record.id || '';
    postTitle.value = record.title || '';
    title.value = postTitle.value ? `「${postTitle.value}」的评论` : '评论';
  });
</script>

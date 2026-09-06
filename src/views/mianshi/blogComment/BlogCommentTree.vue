<template>
  <div class="comment-tree">
    <div class="comment-tree__head">
      「{{ articleTitle || '该文章' }}」的评论
      <span class="comment-tree__count">共 {{ flatList.length }} 条</span>
    </div>
    <a-spin :spinning="loading">
      <div v-if="flatList.length === 0" class="comment-tree__empty">暂无评论</div>
      <div v-else class="comment-tree__list">
        <div v-for="item in flatList" :key="item.id" class="comment-tree__item" :style="{ paddingLeft: `${(item.depth - 1) * 28}px` }">
          <div class="comment-tree__meta">
            <span class="comment-tree__level">{{ levelText(item) }}</span>
            <span class="comment-tree__name">{{ item.nickname || '用户' }}</span>
            <span v-if="item.replyToNickname" class="comment-tree__to">回复 {{ item.replyToNickname }}</span>
            <span class="comment-tree__time">{{ item.createTime || '' }}</span>
            <span v-if="item.ipAddress" class="comment-tree__ip">IP {{ item.ipAddress }}</span>
            <a-tag :color="statusColor(item.status)">{{ statusText(item.status) }}</a-tag>
            <span class="comment-tree__like">赞 {{ item.likeCount || 0 }}</span>
          </div>
          <div class="comment-tree__content">{{ item.content || '' }}</div>
          <div class="comment-tree__actions">
            <a @click="openAudit(item)">审核</a>
            <a-divider type="vertical" />
            <a-popconfirm title="是否确认删除该评论及其回复" @confirm="removeOne(item)">
              <a class="comment-tree__danger">删除</a>
            </a-popconfirm>
          </div>
        </div>
      </div>
    </a-spin>
    <EditModal @register="registerModal" @success="onAudited" />
  </div>
</template>
<script lang="ts" setup>
  import { computed, onMounted, ref, watch } from 'vue';
  import { useModal } from '/@/components/Modal';
  import { deleteOne, listTree } from './blogComment.api';
  import EditModal from './BlogCommentModal.vue';

  const props = defineProps({
    articleId: { type: String, default: '' },
    articleTitle: { type: String, default: '' },
  });
  const emit = defineEmits(['changed']);

  const loading = ref(false);
  const tree = ref<any[]>([]);
  const [registerModal, { openModal }] = useModal();

  const flatList = computed(() => flatten(tree.value, 1));

  watch(
    () => props.articleId,
    () => {
      reload();
    },
  );

  onMounted(() => {
    reload();
  });

  async function reload() {
    if (!props.articleId) {
      tree.value = [];
      return;
    }
    loading.value = true;
    try {
      const res = await listTree(props.articleId);
      tree.value = Array.isArray(res) ? res : res?.result || [];
    } catch (_e) {
      tree.value = [];
    } finally {
      loading.value = false;
    }
  }

  function flatten(nodes: any[], depth: number): any[] {
    const out: any[] = [];
    if (!nodes) {
      return out;
    }
    for (let i = 0; i < nodes.length; i++) {
      const row = { ...nodes[i], depth: nodes[i].depth || depth, floor: i + 1 };
      out.push(row);
      const kids = flatten(nodes[i].children || [], depth + 1);
      for (let j = 0; j < kids.length; j++) {
        out.push(kids[j]);
      }
    }
    return out;
  }

  function levelText(item: any): string {
    if ((item.depth || 1) === 1) {
      return `${item.floor || 1}楼`;
    }
    return `${item.depth}级`;
  }

  function statusText(status): string {
    const n = Number(status);
    if (n === 2) {
      return '审核中';
    }
    if (n === 1) {
      return '公开';
    }
    return '已拒绝';
  }

  function statusColor(status): string {
    const n = Number(status);
    if (n === 2) {
      return 'orange';
    }
    if (n === 1) {
      return 'green';
    }
    return 'red';
  }

  function openAudit(item) {
    openModal(true, { record: item });
  }

  function onAudited() {
    reload();
    emit('changed');
  }

  async function removeOne(item) {
    await deleteOne({ id: item.id }, () => {
      reload();
      emit('changed');
    });
  }
</script>
<style scoped>
  .comment-tree {
    padding: 8px 12px 4px;
    background: #f8fafc;
    border-radius: 8px;
  }
  .comment-tree__head {
    font-weight: 600;
    color: #1f2937;
    margin-bottom: 10px;
  }
  .comment-tree__count {
    margin-left: 8px;
    font-weight: 400;
    color: #6b7280;
    font-size: 12px;
  }
  .comment-tree__empty {
    color: #9ca3af;
    padding: 12px 0 8px;
  }
  .comment-tree__item {
    padding: 10px 0;
    border-top: 1px solid #e5e7eb;
  }
  .comment-tree__meta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    color: #6b7280;
  }
  .comment-tree__level {
    color: #2563eb;
    font-weight: 600;
  }
  .comment-tree__name {
    color: #111827;
    font-weight: 500;
  }
  .comment-tree__to {
    color: #2563eb;
  }
  .comment-tree__ip {
    color: #9ca3af;
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  }
  .comment-tree__content {
    margin-top: 6px;
    color: #111827;
    line-height: 1.6;
    white-space: pre-wrap;
  }
  .comment-tree__actions {
    margin-top: 6px;
  }
  .comment-tree__danger {
    color: #dc2626;
  }
</style>

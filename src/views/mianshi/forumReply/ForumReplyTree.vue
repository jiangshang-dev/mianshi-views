<template>
  <div class="reply-tree">
    <div class="reply-tree__head">
      「{{ postTitle || '该主帖' }}」的评论
      <span class="reply-tree__count">共 {{ flatList.length }} 条</span>
    </div>
    <a-spin :spinning="loading">
      <div v-if="flatList.length === 0" class="reply-tree__empty">暂无评论</div>
      <div v-else class="reply-tree__list">
        <div v-for="item in flatList" :key="item.id" class="reply-tree__item" :style="{ paddingLeft: `${(item.depth - 1) * 28}px` }">
          <div class="reply-tree__meta">
            <span class="reply-tree__level">{{ levelText(item) }}</span>
            <span class="reply-tree__name">{{ item.nickname || '用户' }}</span>
            <span v-if="item.replyToNickname" class="reply-tree__to">回复 {{ item.replyToNickname }}</span>
            <span class="reply-tree__time">{{ item.createTime || '' }}</span>
            <span v-if="item.ipAddress" class="reply-tree__ip">IP {{ item.ipAddress }}</span>
            <a-tag :color="statusColor(item.status)">{{ statusText(item.status) }}</a-tag>
            <a-tag v-if="isFeatured(item)" color="gold">精华</a-tag>
            <span class="reply-tree__like">赞 {{ item.likeCount || 0 }}</span>
          </div>
          <div class="reply-tree__content">{{ item.content || '' }}</div>
          <div class="reply-tree__actions">
            <a @click="openAudit(item)">审核</a>
            <a-divider type="vertical" />
            <a @click="switchFeatured(item)">{{ isFeatured(item) ? '取消精华' : '设为精华' }}</a>
            <a-divider type="vertical" />
            <a-popconfirm title="是否确认删除该回帖" @confirm="removeOne(item)">
              <a class="reply-tree__danger">删除</a>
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
  import { deleteOne, listTree, toggleFeatured } from './forumReply.api';
  import EditModal from './ForumReplyModal.vue';

  const props = defineProps({
    postId: { type: String, default: '' },
    postTitle: { type: String, default: '' },
  });
  const emit = defineEmits(['changed']);

  const loading = ref(false);
  const tree = ref<any[]>([]);
  const [registerModal, { openModal }] = useModal();

  const flatList = computed(() => flatten(tree.value, 1));

  watch(
    () => props.postId,
    () => {
      reload();
    },
  );

  onMounted(() => {
    reload();
  });

  async function reload() {
    if (!props.postId) {
      tree.value = [];
      return;
    }
    loading.value = true;
    try {
      const res = await listTree(props.postId);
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

  function isFeatured(item): boolean {
    return Number(item.featured) === 1 || item.featured === true;
  }

  function openAudit(item) {
    openModal(true, { record: item });
  }

  async function switchFeatured(item) {
    const next = isFeatured(item) ? 0 : 1;
    await toggleFeatured(item.id, next);
    await reload();
    emit('changed');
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
  .reply-tree {
    padding: 8px 12px 4px;
    background: #f8fafc;
    border-radius: 8px;
  }
  .reply-tree__head {
    font-weight: 600;
    color: #1f2937;
    margin-bottom: 10px;
  }
  .reply-tree__count {
    margin-left: 8px;
    font-weight: 400;
    color: #6b7280;
    font-size: 12px;
  }
  .reply-tree__empty {
    color: #9ca3af;
    padding: 12px 0 8px;
  }
  .reply-tree__item {
    padding: 10px 0;
    border-top: 1px solid #e5e7eb;
  }
  .reply-tree__meta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    color: #6b7280;
  }
  .reply-tree__level {
    color: #2563eb;
    font-weight: 600;
  }
  .reply-tree__name {
    color: #111827;
    font-weight: 500;
  }
  .reply-tree__to {
    color: #2563eb;
  }
  .reply-tree__ip {
    color: #9ca3af;
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  }
  .reply-tree__content {
    margin-top: 6px;
    color: #111827;
    line-height: 1.6;
    white-space: pre-wrap;
  }
  .reply-tree__actions {
    margin-top: 6px;
  }
  .reply-tree__danger {
    color: #dc2626;
  }
</style>

<template>
  <div>
    <BasicTable @register="registerTable" :rowSelection="rowSelection">
      <template #tableTitle>
        <a-button @click="expandAll">展开全部</a-button>
        <a-button class="ml-2" @click="collapseAll">折叠全部</a-button>
        <a-dropdown v-if="selectedRowKeys.length > 0">
          <template #overlay>
            <a-menu>
              <a-menu-item key="1" @click="batchHandleDelete">
                <Icon icon="ant-design:delete-outlined"></Icon>
                删除
              </a-menu-item>
            </a-menu>
          </template>
          <a-button class="ml-2">
            批量操作
            <Icon icon="ant-design:down-outlined"></Icon>
          </a-button>
        </a-dropdown>
      </template>
      <template #action="{ record }">
        <TableAction :actions="getActions(record)" />
      </template>
    </BasicTable>
    <a-modal v-model:open="detailOpen" title="评论详情" :footer="null" width="720px">
      <a-descriptions :column="1" bordered size="small">
        <a-descriptions-item label="题目ID">{{ detail.questionId }}</a-descriptions-item>
        <a-descriptions-item label="用户">{{ detail.nickname || '-' }}（{{ detail.userId || '-' }}）</a-descriptions-item>
        <a-descriptions-item label="IP">{{ detail.ipAddress || '-' }}</a-descriptions-item>
        <a-descriptions-item label="状态">{{ Number(detail.status) === 1 ? '公开' : '审核未过' }}</a-descriptions-item>
        <a-descriptions-item label="未过原因">{{ detail.rejectReason || '-' }}</a-descriptions-item>
        <a-descriptions-item label="回复给">{{ detail.replyToNickname || '-' }}</a-descriptions-item>
        <a-descriptions-item label="点赞 / 点踩">{{ detail.likeCount || 0 }} / {{ detail.dislikeCount || 0 }}</a-descriptions-item>
        <a-descriptions-item label="内容">{{ detail.content }}</a-descriptions-item>
        <a-descriptions-item label="时间">{{ detail.createTime }}</a-descriptions-item>
      </a-descriptions>
      <div class="mt-4 mb-2 font-medium">所在讨论串</div>
      <div v-if="threadRows.length === 0" class="text-secondary">暂无讨论串</div>
      <div
        v-for="row in threadRows"
        :key="row.id"
        class="thread-item"
        :class="{ active: row.active }"
        :style="{ marginLeft: `${row.depth * 20}px` }"
      >
        <div class="flex items-center justify-between">
          <span class="font-medium">{{ row.nickname || '用户' }}</span>
          <span class="text-secondary text-xs">{{ row.createTime }}{{ row.ipAddress ? ` · IP ${row.ipAddress}` : '' }}</span>
        </div>
        <div class="mt-1">
          <span v-if="row.replyToNickname" class="text-blue-500">回复 @{{ row.replyToNickname }}：</span>
          {{ row.content }}
        </div>
        <div class="mt-1 text-secondary text-xs">
          {{ Number(row.status) === 1 ? '公开' : '审核未过' }} · 赞 {{ row.likeCount || 0 }} · 踩 {{ row.dislikeCount || 0 }}
        </div>
      </div>
    </a-modal>
  </div>
</template>
<script lang="ts" name="mianshi-comment" setup>
  import { reactive, ref } from 'vue';
  import { BasicTable, TableAction } from '/@/components/Table';
  import { useListPage } from '/@/hooks/system/useListPage';
  import { list, queryById, deleteOne, batchDelete } from './comment.api';
  import { columns, searchFormSchema } from './comment.data';

  interface ThreadRow {
    id: string;
    depth: number;
    active: boolean;
    nickname: string;
    ipAddress: string;
    content: string;
    replyToNickname: string;
    status: number;
    createTime: string;
    likeCount: number;
    dislikeCount: number;
    children?: ThreadRow[];
  }

  const detailOpen = ref(false);
  const detail = reactive<Recordable>({});
  const threadRows = ref<ThreadRow[]>([]);

  const { tableContext } = useListPage({
    designScope: 'mianshi-comment',
    tableProps: {
      title: '题目评论',
      api: list,
      columns,
      formConfig: { schemas: searchFormSchema },
      actionColumn: { width: 140, fixed: 'right' },
      showIndexColumn: false,
      isTreeTable: true,
      rowKey: 'id',
      childrenColumnName: 'children',
    },
  });
  const [registerTable, { reload, expandAll, collapseAll }, { rowSelection, selectedRowKeys }] = tableContext;

  function getActions(record) {
    return [
      { label: '详情', onClick: () => openDetail(record) },
      {
        label: '删除',
        popConfirm: { title: '是否确认删除（含其下回复）', confirm: () => handleDelete(record) },
      },
    ];
  }

  function flattenThread(node: Recordable | null, activeId: string, depth: number, out: ThreadRow[]) {
    if (!node || !node.id) {
      return;
    }
    const row: ThreadRow = {
      id: node.id,
      depth,
      active: node.id === activeId,
      nickname: node.nickname || '用户',
      ipAddress: node.ipAddress || '',
      content: node.content || '',
      replyToNickname: node.replyToNickname || '',
      status: node.status,
      createTime: node.createTime,
      likeCount: node.likeCount || 0,
      dislikeCount: node.dislikeCount || 0,
    };
    out.push(row);
    const kids = node.children || [];
    for (let i = 0; i < kids.length; i++) {
      flattenThread(kids[i], activeId, depth + 1, out);
    }
  }

  async function openDetail(record) {
    Object.assign(detail, record);
    threadRows.value = [];
    detailOpen.value = true;
    try {
      const data = await queryById({ id: record.id });
      const comment = data?.comment || record;
      Object.assign(detail, comment);
      const rows: ThreadRow[] = [];
      flattenThread(data?.thread || record, comment.id, 0, rows);
      threadRows.value = rows;
    } catch (_e) {
      const rows: ThreadRow[] = [];
      flattenThread(record, record.id, 0, rows);
      threadRows.value = rows;
    }
  }

  async function handleDelete(record) {
    await deleteOne({ id: record.id }, reload);
  }

  async function batchHandleDelete() {
    await batchDelete({ ids: selectedRowKeys.value }, () => {
      selectedRowKeys.value = [];
      reload();
    });
  }
</script>
<style scoped>
  .thread-item {
    padding: 10px 12px;
    margin-bottom: 8px;
    border-radius: 8px;
    background: #fafafa;
    border: 1px solid #f0f0f0;
  }
  .thread-item.active {
    background: #e6f4ff;
    border-color: #91caff;
  }
</style>

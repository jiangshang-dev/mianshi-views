<template>
  <div>
    <BasicTable @register="registerTable" :rowSelection="rowSelection">
      <template #tableTitle>
        <a-dropdown v-if="selectedRowKeys.length > 0">
          <template #overlay>
            <a-menu>
              <a-menu-item key="1" @click="batchHandleDelete">
                <Icon icon="ant-design:delete-outlined"></Icon>
                删除
              </a-menu-item>
            </a-menu>
          </template>
          <a-button>
            批量操作
            <Icon icon="ant-design:down-outlined"></Icon>
          </a-button>
        </a-dropdown>
      </template>
      <template #action="{ record }">
        <TableAction :actions="getActions(record)" />
      </template>
    </BasicTable>
    <a-modal v-model:open="detailOpen" title="举报详情" :footer="null" width="680px">
      <a-descriptions :column="1" bordered size="small">
        <a-descriptions-item label="对象">{{ targetTypeLabel(detail.targetType) }}</a-descriptions-item>
        <a-descriptions-item label="对象ID">{{ detail.targetId || '-' }}</a-descriptions-item>
        <a-descriptions-item label="标题/摘要">{{ detail.targetTitle || '-' }}</a-descriptions-item>
        <a-descriptions-item label="原因">{{ detail.reportType || '-' }}</a-descriptions-item>
        <a-descriptions-item label="状态">{{ statusText(detail.status) }}</a-descriptions-item>
        <a-descriptions-item label="举报人">{{ detail.username || '-' }}（{{ detail.userId || '-' }}）</a-descriptions-item>
        <a-descriptions-item label="IP">{{ detail.ipAddress || '-' }}</a-descriptions-item>
        <a-descriptions-item label="说明">{{ detail.content || '-' }}</a-descriptions-item>
        <a-descriptions-item label="时间">{{ detail.createTime || '-' }}</a-descriptions-item>
      </a-descriptions>
    </a-modal>
  </div>
</template>
<script lang="ts" name="mianshi-content-report" setup>
  import { reactive, ref } from 'vue';
  import { BasicTable, TableAction } from '/@/components/Table';
  import { useListPage } from '/@/hooks/system/useListPage';
  import { list, updateStatus, deleteOne, batchDelete } from './contentReport.api';
  import { columns, searchFormSchema, statusText, targetTypeLabel } from './contentReport.data';

  const detailOpen = ref(false);
  const detail = reactive<Recordable>({});

  const { tableContext } = useListPage({
    designScope: 'mianshi-content-report',
    tableProps: {
      title: '内容举报',
      api: list,
      columns,
      formConfig: { schemas: searchFormSchema },
      actionColumn: { width: 240 },
      showIndexColumn: true,
    },
  });
  const [registerTable, { reload }, { rowSelection, selectedRowKeys }] = tableContext;

  function getActions(record) {
    const actions = [{ label: '详情', onClick: () => openDetail(record) }];
    if (Number(record.status) === 0) {
      actions.push({
        label: '已处理',
        popConfirm: { title: '确认标记为已处理？', confirm: () => handleStatus(record, 1) },
      });
      actions.push({
        label: '忽略',
        popConfirm: { title: '确认忽略这条举报？', confirm: () => handleStatus(record, 2) },
      });
    }
    actions.push({
      label: '删除',
      popConfirm: { title: '是否确认删除', confirm: () => handleDelete(record) },
    });
    return actions;
  }

  function openDetail(record) {
    Object.assign(detail, record);
    detailOpen.value = true;
  }

  async function handleStatus(record, status: number) {
    await updateStatus(record.id, status);
    await reload();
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

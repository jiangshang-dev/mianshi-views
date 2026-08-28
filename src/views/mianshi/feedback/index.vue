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
    <a-modal v-model:open="detailOpen" title="反馈详情" :footer="null" width="640px">
      <a-descriptions :column="1" bordered size="small">
        <a-descriptions-item label="类型">{{ detail.feedbackType }}</a-descriptions-item>
        <a-descriptions-item label="状态">{{ Number(detail.status) === 1 ? '已处理' : '待处理' }}</a-descriptions-item>
        <a-descriptions-item label="用户">{{ detail.userNickname || '-' }}（{{ detail.userId || '-' }}）</a-descriptions-item>
        <a-descriptions-item label="联系方式">{{ detail.contact || '-' }}</a-descriptions-item>
        <a-descriptions-item label="内容">{{ detail.content }}</a-descriptions-item>
      </a-descriptions>
    </a-modal>
  </div>
</template>
<script lang="ts" name="mianshi-feedback" setup>
  import { reactive, ref } from 'vue';
  import { BasicTable, TableAction } from '/@/components/Table';
  import { useListPage } from '/@/hooks/system/useListPage';
  import { list, updateStatus, deleteOne, batchDelete } from './feedback.api';
  import { columns, searchFormSchema } from './feedback.data';

  const detailOpen = ref(false);
  const detail = reactive<Recordable>({});

  const { tableContext } = useListPage({
    designScope: 'mianshi-feedback',
    tableProps: {
      title: '意见反馈',
      api: list,
      columns,
      formConfig: { schemas: searchFormSchema },
      actionColumn: { width: 200 },
      showIndexColumn: true,
    },
  });
  const [registerTable, { reload }, { rowSelection, selectedRowKeys }] = tableContext;

  function getActions(record) {
    const actions = [{ label: '详情', onClick: () => openDetail(record) }];
    if (Number(record.status) !== 1) {
      actions.push({
        label: '标记已处理',
        popConfirm: { title: '确认标记为已处理？', confirm: () => handleDone(record) },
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

  async function handleDone(record) {
    await updateStatus(record.id, 1);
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

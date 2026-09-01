<template>
  <div>
    <BasicTable @register="registerTable" :rowSelection="rowSelection">
      <template #tableTitle>
        <a-button type="primary" preIcon="ant-design:plus-outlined" @click="handleAdd">新增</a-button>
      </template>
      <template #action="{ record }">
        <TableAction :actions="getActions(record)" />
      </template>
    </BasicTable>
    <EditModal @register="registerModal" @success="reload" />
  </div>
</template>
<script lang="ts" name="mianshi-aiQuota" setup>
  import { BasicTable, TableAction } from '/@/components/Table';
  import { useModal } from '/@/components/Modal';
  import { list, deleteOne } from './aiQuota.api';
  import { columns, searchFormSchema } from './aiQuota.data';
  import EditModal from './AiQuotaModal.vue';
  import { useListPage } from '/@/hooks/system/useListPage';

  const [registerModal, { openModal }] = useModal();
  const { tableContext } = useListPage({
    designScope: 'mianshi-aiQuota',
    tableProps: {
      title: 'AI额度',
      api: list,
      columns,
      formConfig: { schemas: searchFormSchema },
      actionColumn: { width: 140 },
      showIndexColumn: true,
    },
  });
  const [registerTable, { reload }, { rowSelection }] = tableContext;

  function getActions(record) {
    return [
      { label: '编辑', onClick: () => openModal(true, { record, isUpdate: true }) },
      { label: '删除', popConfirm: { title: '是否确认删除', confirm: () => deleteOne({ id: record.id }, reload) } },
    ];
  }
  function handleAdd() {
    openModal(true, { isUpdate: false });
  }
</script>

<template>
  <div>
    <BasicTable @register="registerTable" :rowSelection="rowSelection">
      <template #tableTitle>
        <a-button type="primary" preIcon="ant-design:plus-outlined" @click="handleAdd">新增</a-button>
        <a-button type="primary" preIcon="ant-design:export-outlined" @click="onExportXls">导出</a-button>
        <j-upload-button type="primary" preIcon="ant-design:import-outlined" @click="onImportXls">导入</j-upload-button>
        <a-button :loading="syncing" preIcon="ant-design:cloud-sync-outlined" @click="handleSyncEs">同步ES</a-button>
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
    <EditModal @register="registerModal" @success="reload" />
  </div>
</template>
<script lang="ts" name="mianshi-question" setup>
  import { ref } from 'vue';
  import { BasicTable, TableAction } from '/@/components/Table';
  import { useModal } from '/@/components/Modal';
  import { useMessage } from '/@/hooks/web/useMessage';
  import { list, deleteOne, batchDelete, getExportUrl, getImportUrl, syncEs } from './question.api';
  import { columns, searchFormSchema } from './question.data';
  import EditModal from './QuestionModal.vue';
  import { useListPage } from '/@/hooks/system/useListPage';

  const { createMessage } = useMessage();
  const syncing = ref(false);
  const [registerModal, { openModal }] = useModal();
  const { onExportXls, onImportXls, tableContext } = useListPage({
    designScope: 'mianshi-question',
    tableProps: {
      title: '题目管理',
      api: list,
      columns,
      formConfig: { schemas: searchFormSchema },
      actionColumn: { width: 140 },
      showIndexColumn: true,
    },
    exportConfig: { name: '题目管理', url: getExportUrl },
    importConfig: { url: getImportUrl },
  });

  const [registerTable, { reload }, { rowSelection, selectedRowKeys }] = tableContext;

  function getActions(record) {
    return [
      { label: '编辑', onClick: handleEdit.bind(null, record) },
      {
        label: '删除',
        popConfirm: { title: '是否确认删除', confirm: handleDelete.bind(null, record) },
      },
    ];
  }

  function handleAdd() {
    openModal(true, { isUpdate: false });
  }

  function handleEdit(record) {
    openModal(true, { record, isUpdate: true });
  }

  async function handleDelete(record) {
    await deleteOne({ id: record.id }, reload);
  }

  async function handleSyncEs() {
    if (syncing.value) {
      return;
    }
    syncing.value = true;
    try {
      const msg = await syncEs();
      createMessage.success(typeof msg === 'string' ? msg : '题库已提交同步 ES');
    } finally {
      syncing.value = false;
    }
  }

  async function batchHandleDelete() {
    await batchDelete({ ids: selectedRowKeys.value }, () => {
      selectedRowKeys.value = [];
      reload();
    });
  }
</script>

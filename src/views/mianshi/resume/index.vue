<template>
  <div>
    <BasicTable @register="registerTable" :rowSelection="rowSelection">
      <template #tableTitle>
        <!--
        <a-button type="primary" preIcon="ant-design:plus-outlined" @click="handleAdd">新增</a-button>
        -->
        <a-button type="primary" preIcon="ant-design:export-outlined" @click="onExportXls">导出</a-button>
        <!--
        <j-upload-button type="primary" preIcon="ant-design:import-outlined" @click="onImportXls">导入</j-upload-button>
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
        -->
      </template>
      <template #action="{ record }">
        <TableAction :actions="getActions(record)" />
      </template>
    </BasicTable>
    <EditModal @register="registerModal" @success="reload" />
  </div>
</template>
<script lang="ts" name="mianshi-resume-detail" setup>
  import { BasicTable, TableAction } from '/@/components/Table';
  import { useModal } from '/@/components/Modal';
  import { list, getExportUrl, getImportUrl } from './resume.api';
  // import { list, deleteOne, batchDelete, getExportUrl, getImportUrl } from './resume.api';
  import { columns, searchFormSchema } from './resume.data';
  import EditModal from './ResumeModal.vue';
  import { useListPage } from '/@/hooks/system/useListPage';

  const [registerModal, { openModal }] = useModal();
  const { onExportXls, onImportXls, tableContext } = useListPage({
    designScope: 'mianshi-resume',
    tableProps: {
      title: '简历管理',
      api: list,
      columns,
      formConfig: { schemas: searchFormSchema },
      actionColumn: { width: 80 },
      showIndexColumn: true,
    },
    exportConfig: { name: '简历管理', url: getExportUrl },
    importConfig: { url: getImportUrl },
  });

  const [registerTable, { reload }, { rowSelection, selectedRowKeys }] = tableContext;

  function getActions(record) {
    return [
      { label: '详情', onClick: handleDetail.bind(null, record) },
      // { label: '编辑', onClick: handleEdit.bind(null, record) },
      // {
      //   label: '删除',
      //   popConfirm: { title: '是否确认删除', confirm: handleDelete.bind(null, record) },
      // },
    ];
  }

  function handleDetail(record) {
    openModal(true, { record, isUpdate: true, isDetail: true });
  }

  // function handleAdd() {
  //   openModal(true, { isUpdate: false });
  // }

  // function handleEdit(record) {
  //   openModal(true, { record, isUpdate: true });
  // }

  // async function handleDelete(record) {
  //   await deleteOne({ id: record.id }, reload);
  // }

  // async function batchHandleDelete() {
  //   await batchDelete({ ids: selectedRowKeys.value }, () => {
  //     selectedRowKeys.value = [];
  //     reload();
  //   });
  // }
</script>

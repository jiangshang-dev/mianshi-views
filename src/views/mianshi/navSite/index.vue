<template>
  <div>
    <BasicTable @register="registerTable">
      <template #tableTitle>
        <a-button type="primary" preIcon="ant-design:plus-outlined" @click="handleAdd">新增站点</a-button>
      </template>
      <template #action="{ record }">
        <TableAction :actions="getActions(record)" />
      </template>
    </BasicTable>
    <EditModal @register="registerModal" @success="reload" />
  </div>
</template>

<script lang="ts" setup>
  import { BasicTable, TableAction, useTable } from '/@/components/Table';
  import { useModal } from '/@/components/Modal';
  import { useMessage } from '/@/hooks/web/useMessage';
  import { columns, deleteSite, listSites, searchFormSchema } from './navSite.data';
  import EditModal from './SiteModal.vue';

  const { createMessage } = useMessage();
  const [registerModal, { openModal }] = useModal();

  const [registerTable, { reload }] = useTable({
    title: '导航站点',
    api: listSites,
    columns,
    formConfig: { schemas: searchFormSchema },
    useSearchForm: true,
    showIndexColumn: true,
    actionColumn: {
      title: '操作',
      dataIndex: 'action',
      width: 150,
      fixed: 'right',
      slots: { customRender: 'action' },
    },
  });

  function getActions(record) {
    return [
      { label: '编辑', onClick: () => openModal(true, { record, isUpdate: true }) },
      {
        label: '删除',
        color: 'error',
        popConfirm: {
          title: '确认删除该站点？',
          confirm: () => handleDelete(record.id),
        },
      },
    ];
  }

  function handleAdd() {
    openModal(true, { isUpdate: false });
  }

  async function handleDelete(id: string) {
    await deleteSite(id);
    createMessage.success('删除成功');
    reload();
  }
</script>

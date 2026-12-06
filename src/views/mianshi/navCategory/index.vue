<template>
  <div>
    <BasicTable @register="registerTable">
      <template #tableTitle>
        <a-button type="primary" preIcon="ant-design:plus-outlined" @click="handleAdd">新增分类</a-button>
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
  import { columns, deleteCategory, listCategories, searchFormSchema } from './navCategory.data';
  import EditModal from './CategoryModal.vue';

  const { createMessage } = useMessage();
  const [registerModal, { openModal }] = useModal();

  const [registerTable, { reload }] = useTable({
    title: '导航分类',
    api: listCategories,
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
          title: '确认删除该分类？分类下的站点需先调整',
          confirm: () => handleDelete(record.id),
        },
      },
    ];
  }

  function handleAdd() {
    openModal(true, { isUpdate: false });
  }

  async function handleDelete(id: string) {
    await deleteCategory(id);
    createMessage.success('删除成功');
    reload();
  }
</script>

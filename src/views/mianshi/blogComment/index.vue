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
    <EditModal @register="registerModal" @success="reload" />
  </div>
</template>
<script lang="ts" name="mianshi-blogComment" setup>
  import { BasicTable, TableAction } from '/@/components/Table';
  import { useModal } from '/@/components/Modal';
  import { list, deleteOne, batchDelete } from './blogComment.api';
  import { columns, searchFormSchema } from './blogComment.data';
  import EditModal from './BlogCommentModal.vue';
  import { useListPage } from '/@/hooks/system/useListPage';

  const [registerModal, { openModal }] = useModal();
  const { tableContext } = useListPage({
    designScope: 'mianshi-blogComment',
    tableProps: {
      title: '专栏评论',
      api: list,
      columns,
      formConfig: { schemas: searchFormSchema },
      actionColumn: { width: 140 },
      showIndexColumn: true,
    },
  });
  const [registerTable, { reload }, { rowSelection, selectedRowKeys }] = tableContext;
  function getActions(record) {
    return [
      { label: '审核', onClick: () => openModal(true, { record }) },
      { label: '删除', popConfirm: { title: '是否确认删除', confirm: () => deleteOne({ id: record.id }, reload) } },
    ];
  }
  async function batchHandleDelete() {
    await batchDelete({ ids: selectedRowKeys.value }, () => {
      selectedRowKeys.value = [];
      reload();
    });
  }
</script>

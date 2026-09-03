<template>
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
</template>
<script lang="ts" setup>
  import { watch, nextTick } from 'vue';
  import { BasicTable, TableAction } from '/@/components/Table';
  import { useModal } from '/@/components/Modal';
  import { list, deleteOne, batchDelete } from './forumReply.api';
  import { columns, searchFormSchema } from './forumReply.data';
  import EditModal from './ForumReplyModal.vue';
  import { useListPage } from '/@/hooks/system/useListPage';

  const props = defineProps({
    postId: { type: String, default: '' },
  });

  const [registerModal, { openModal }] = useModal();
  const { tableContext } = useListPage({
    designScope: 'mianshi-forumReply',
    tableProps: {
      title: '回帖',
      api: list,
      columns,
      formConfig: { schemas: searchFormSchema },
      actionColumn: { width: 140 },
      showIndexColumn: true,
    },
  });
  const [registerTable, { reload, getForm }, { rowSelection, selectedRowKeys }] = tableContext;

  watch(
    () => props.postId,
    async (id) => {
      if (!id) {
        return;
      }
      await nextTick();
      try {
        await getForm().setFieldsValue({ postId: id });
      } catch (_e) {
      }
      reload();
    },
    { immediate: true },
  );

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

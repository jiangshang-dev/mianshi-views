<template>
  <div>
    <BasicTable @register="registerTable" :rowSelection="rowSelection">
      <template #tableTitle>
        <a-button type="primary" preIcon="ant-design:plus-outlined" @click="handleAdd">新增</a-button>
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
    <CommentsModal @register="registerCommentModal" @success="reload" />
  </div>
</template>
<script lang="ts" name="mianshi-blogArticle" setup>
  import { ref } from 'vue';
  import { BasicTable, TableAction } from '/@/components/Table';
  import { useModal } from '/@/components/Modal';
  import { useMessage } from '/@/hooks/web/useMessage';
  import { list, deleteOne, batchDelete, syncEs } from './blogArticle.api';
  import { columns, searchFormSchema } from './blogArticle.data';
  import EditModal from './BlogArticleModal.vue';
  import CommentsModal from '../blogComment/BlogCommentCommentsModal.vue';
  import { useListPage } from '/@/hooks/system/useListPage';

  const { createMessage } = useMessage();
  const syncing = ref(false);
  const [registerModal, { openModal }] = useModal();
  const [registerCommentModal, { openModal: openCommentModal }] = useModal();
  const { tableContext } = useListPage({
    designScope: 'mianshi-blogArticle',
    tableProps: {
      title: '专栏文章',
      api: list,
      columns,
      formConfig: { schemas: searchFormSchema },
      actionColumn: { width: 180 },
      showIndexColumn: true,
    },
  });
  const [registerTable, { reload }, { rowSelection, selectedRowKeys }] = tableContext;

  function getActions(record) {
    return [
      { label: '评论', onClick: () => openCommentModal(true, { record }) },
      { label: '编辑', onClick: () => openModal(true, { record, isUpdate: true }) },
      { label: '删除', popConfirm: { title: '是否确认删除', confirm: () => deleteOne({ id: record.id }, reload) } },
    ];
  }
  function handleAdd() {
    openModal(true, { isUpdate: false });
  }
  async function handleSyncEs() {
    if (syncing.value) {
      return;
    }
    syncing.value = true;
    try {
      const msg = await syncEs();
      createMessage.success(typeof msg === 'string' ? msg : '专栏已提交同步 ES');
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

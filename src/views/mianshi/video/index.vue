<template>
  <div>
    <BasicTable @register="registerTable">
      <template #tableTitle>
        <a-button type="primary" preIcon="ant-design:plus-outlined" @click="handleAdd">新增视频</a-button>
        <a-button type="primary" ghost preIcon="ant-design:cloud-upload-outlined" @click="handleUpload">
          上传视频
        </a-button>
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
  import { deleteVideo, listVideos, searchFormSchema, columns } from './video.data';
  import EditModal from './VideoModal.vue';

  const { createMessage } = useMessage();
  const [registerModal, { openModal }] = useModal();

  const [registerTable, { reload }] = useTable({
    title: '视频内容',
    api: listVideos,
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
          title: '确认删除该视频？删除后前台不再展示',
          confirm: () => handleDelete(record.id),
        },
      },
    ];
  }

  function handleAdd() {
    openModal(true, { isUpdate: false });
  }

  function handleUpload() {
    openModal(true, { isUpdate: false, autoUpload: true });
  }

  async function handleDelete(id: string) {
    await deleteVideo(id);
    createMessage.success('删除成功');
    reload();
  }
</script>

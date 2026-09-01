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
    <a-modal v-model:open="detailOpen" title="纠错详情" :footer="null" width="680px">
      <a-descriptions :column="1" bordered size="small">
        <a-descriptions-item label="题目">
          <a @click="openQuestion(detail)">{{ detail.questionTitle || detail.questionId || '-' }}</a>
        </a-descriptions-item>
        <a-descriptions-item label="题目ID">{{ detail.questionId || '-' }}</a-descriptions-item>
        <a-descriptions-item label="类型">{{ detail.reportType }}</a-descriptions-item>
        <a-descriptions-item label="状态">{{ statusLabel(detail.status) }}</a-descriptions-item>
        <a-descriptions-item label="用户">{{ detail.username || '-' }}（{{ detail.userId || '-' }}）</a-descriptions-item>
        <a-descriptions-item label="联系方式">{{ detail.contact || '-' }}</a-descriptions-item>
        <a-descriptions-item label="说明">{{ detail.content }}</a-descriptions-item>
        <a-descriptions-item label="备注">{{ detail.remark || '-' }}</a-descriptions-item>
        <a-descriptions-item label="时间">{{ detail.createTime || '-' }}</a-descriptions-item>
      </a-descriptions>
      <div class="mt-4 text-right">
        <a-button type="primary" @click="openQuestion(detail)">修改题目</a-button>
      </div>
    </a-modal>
    <QuestionModal @register="registerQuestionModal" @success="onQuestionSaved" />
  </div>
</template>
<script lang="ts" name="mianshi-question-report" setup>
  import { h, reactive, ref } from 'vue';
  import { BasicTable, TableAction } from '/@/components/Table';
  import { useModal } from '/@/components/Modal';
  import { useListPage } from '/@/hooks/system/useListPage';
  import { useMessage } from '/@/hooks/web/useMessage';
  import { list, updateStatus, deleteOne, batchDelete } from './questionReport.api';
  import { columns as baseColumns, searchFormSchema } from './questionReport.data';
  import QuestionModal from '../question/QuestionModal.vue';

  const columns = baseColumns.map((col) => {
    if (col.dataIndex !== 'questionTitle') {
      return col;
    }
    return {
      ...col,
      customRender: ({ record }) =>
        h(
          'a',
          { onClick: () => openQuestion(record) },
          record.questionTitle || record.questionId || '-'
        ),
    };
  });

  const detailOpen = ref(false);
  const detail = reactive<Recordable>({});
  const { createMessage } = useMessage();
  const [registerQuestionModal, { openModal: openQuestionModal }] = useModal();

  const { tableContext } = useListPage({
    designScope: 'mianshi-question-report',
    tableProps: {
      title: '题目纠错',
      api: list,
      columns,
      formConfig: { schemas: searchFormSchema },
      actionColumn: { width: 280 },
      showIndexColumn: true,
    },
  });
  const [registerTable, { reload }, { rowSelection, selectedRowKeys }] = tableContext;

  function statusLabel(status: unknown): string {
    const n = Number(status);
    if (n === 1) {
      return '已处理';
    }
    if (n === 2) {
      return '已忽略';
    }
    return '待处理';
  }

  function openQuestion(record) {
    const questionId = record?.questionId;
    if (!questionId) {
      createMessage.warning('没有题目ID，无法打开');
      return;
    }
    openQuestionModal(true, { record: { id: questionId }, isUpdate: true });
  }

  function onQuestionSaved() {
    createMessage.success('题目已保存，可把这条纠错标成已处理');
  }

  function getActions(record) {
    const actions = [
      { label: '详情', onClick: () => openDetail(record) },
      { label: '改题目', onClick: () => openQuestion(record) },
    ];
    if (Number(record.status) === 0) {
      actions.push({
        label: '已处理',
        popConfirm: { title: '确认标记为已处理？', confirm: () => handleStatus(record, 1) },
      });
      actions.push({
        label: '忽略',
        popConfirm: { title: '确认忽略这条纠错？', confirm: () => handleStatus(record, 2) },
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

  async function handleStatus(record, status: number) {
    await updateStatus(record.id, status);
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

<template>
  <div>
    <BasicTable @register="registerTable">
      <template #tableTitle>
        <a-button type="primary" preIcon="ant-design:plus-outlined" @click="handleAdjust">调账</a-button>
      </template>
    </BasicTable>
    <AdjustModal @register="registerModal" @success="reload" />
  </div>
</template>
<script lang="ts" name="mianshi-pointsLedger" setup>
  import { BasicTable } from '/@/components/Table';
  import { useModal } from '/@/components/Modal';
  import { list } from './pointsLedger.api';
  import { columns, searchFormSchema } from './pointsLedger.data';
  import AdjustModal from './PointsAdjustModal.vue';
  import { useListPage } from '/@/hooks/system/useListPage';

  const [registerModal, { openModal }] = useModal();
  const { tableContext } = useListPage({
    designScope: 'mianshi-pointsLedger',
    tableProps: {
      title: '积分流水',
      api: list,
      columns,
      formConfig: { schemas: searchFormSchema },
      showActionColumn: false,
      showIndexColumn: true,
    },
  });
  const [registerTable, { reload }] = tableContext;

  function handleAdjust() {
    openModal(true, {});
  }
</script>

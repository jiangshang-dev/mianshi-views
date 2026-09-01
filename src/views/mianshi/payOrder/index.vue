<template>
  <div>
    <BasicTable @register="registerTable" />
  </div>
</template>
<script lang="ts" name="mianshi-payOrder" setup>
  import { BasicTable } from '/@/components/Table';
  import { list } from './payOrder.api';
  import { columns, searchFormSchema } from './payOrder.data';
  import { useListPage } from '/@/hooks/system/useListPage';

  const { tableContext } = useListPage({
    designScope: 'mianshi-payOrder',
    tableProps: {
      title: '支付订单',
      api: list,
      columns,
      formConfig: { schemas: searchFormSchema },
      showActionColumn: false,
      showIndexColumn: true,
    },
  });
  const [registerTable] = tableContext;
</script>

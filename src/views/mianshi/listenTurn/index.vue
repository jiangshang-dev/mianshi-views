<template>
  <div>
    <BasicTable @register="registerTable" />
  </div>
</template>
<script lang="ts" name="mianshi-listenTurn" setup>
  import { BasicTable } from '/@/components/Table';
  import { useListPage } from '/@/hooks/system/useListPage';
  import { list } from './listenTurn.api';
  import { columns, searchFormSchema } from './listenTurn.data';

  const { tableContext } = useListPage({
    designScope: 'mianshi-listenTurn',
    tableProps: {
      title: 'AI辅助面试',
      api: list,
      columns,
      formConfig: { schemas: searchFormSchema },
      actionColumn: { ifShow: false },
      showIndexColumn: true,
    },
  });

  const [registerTable] = tableContext;
</script>

<template>
  <div>
    <BasicTable @register="registerTable">
      <template #tableTitle>
        <a-button type="primary" preIcon="ant-design:gift-outlined" @click="openGift">赠送会员</a-button>
      </template>
    </BasicTable>
    <BasicModal @register="registerModal" title="赠送会员" @ok="submitGift" :width="480">
      <BasicForm @register="registerForm" />
    </BasicModal>
  </div>
</template>
<script lang="ts" name="mianshi-memberRecord" setup>
  import { BasicTable } from '/@/components/Table';
  import { BasicModal, useModal } from '/@/components/Modal';
  import { BasicForm, useForm } from '/@/components/Form';
  import { list, gift } from './memberRecord.api';
  import { columns, searchFormSchema, giftFormSchema } from './memberRecord.data';
  import { useListPage } from '/@/hooks/system/useListPage';

  const { tableContext } = useListPage({
    designScope: 'mianshi-memberRecord',
    tableProps: {
      title: '开通记录',
      api: list,
      columns,
      formConfig: { schemas: searchFormSchema },
      showActionColumn: false,
      showIndexColumn: true,
    },
  });
  const [registerTable, { reload }] = tableContext;
  const [registerModal, { openModal, closeModal, setModalProps }] = useModal();
  const [registerForm, { resetFields, validate }] = useForm({
    schemas: giftFormSchema,
    showActionButtonGroup: false,
    labelWidth: 90,
  });

  async function openGift() {
    await resetFields();
    openModal(true);
  }

  async function submitGift() {
    try {
      const values = await validate();
      setModalProps({ confirmLoading: true });
      await gift(values);
      closeModal();
      reload();
    } finally {
      setModalProps({ confirmLoading: false });
    }
  }
</script>

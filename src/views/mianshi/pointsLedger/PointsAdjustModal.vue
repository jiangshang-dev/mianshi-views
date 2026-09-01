<template>
  <BasicModal v-bind="$attrs" @register="registerModal" title="积分调账" @ok="handleSubmit" :width="480">
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>
<script lang="ts" setup>
  import { BasicModal, useModalInner } from '/@/components/Modal';
  import { BasicForm, useForm } from '/@/components/Form/index';
  import { adjustFormSchema } from './pointsLedger.data';
  import { adjust } from './pointsLedger.api';

  const emit = defineEmits(['success', 'register']);
  const [registerForm, { resetFields, validate }] = useForm({
    schemas: adjustFormSchema,
    showActionButtonGroup: false,
    labelWidth: 100,
  });
  const [registerModal, { setModalProps, closeModal }] = useModalInner(async () => {
    await resetFields();
    setModalProps({ confirmLoading: false });
  });

  async function handleSubmit() {
    try {
      const values = await validate();
      setModalProps({ confirmLoading: true });
      await adjust(values);
      closeModal();
      emit('success');
    } finally {
      setModalProps({ confirmLoading: false });
    }
  }
</script>

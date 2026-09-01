<template>
  <BasicModal v-bind="$attrs" @register="registerModal" title="发货" @ok="handleSubmit" :width="480">
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>
<script lang="ts" setup>
  import { ref } from 'vue';
  import { BasicModal, useModalInner } from '/@/components/Modal';
  import { BasicForm, useForm } from '/@/components/Form/index';
  import { shipFormSchema } from './mallOrder.data';
  import { ship } from './mallOrder.api';

  const emit = defineEmits(['success', 'register']);
  const orderId = ref('');
  const [registerForm, { resetFields, validate }] = useForm({
    schemas: shipFormSchema,
    showActionButtonGroup: false,
    labelWidth: 90,
  });
  const [registerModal, { setModalProps, closeModal }] = useModalInner(async (data) => {
    await resetFields();
    setModalProps({ confirmLoading: false });
    orderId.value = data?.record?.id;
  });

  async function handleSubmit() {
    try {
      const values = await validate();
      setModalProps({ confirmLoading: true });
      await ship(orderId.value, values);
      closeModal();
      emit('success');
    } finally {
      setModalProps({ confirmLoading: false });
    }
  }
</script>

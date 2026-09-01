<template>
  <BasicModal v-bind="$attrs" @register="registerModal" :title="getTitle" @ok="handleSubmit" :width="720">
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>
<script lang="ts" setup>
  import { ref, computed, unref } from 'vue';
  import { BasicModal, useModalInner } from '/@/components/Modal';
  import { BasicForm, useForm } from '/@/components/Form/index';
  import { fenToYuan, formSchema, yuanToFen } from './mallProduct.data';
  import { saveOrUpdate, queryById } from './mallProduct.api';

  const emit = defineEmits(['success', 'register']);
  const isUpdate = ref(true);
  const [registerForm, { resetFields, setFieldsValue, validate }] = useForm({
    schemas: formSchema,
    showActionButtonGroup: false,
    labelWidth: 130,
  });
  const [registerModal, { setModalProps, closeModal }] = useModalInner(async (data) => {
    await resetFields();
    setModalProps({ confirmLoading: false });
    isUpdate.value = !!data?.isUpdate;
    if (unref(isUpdate)) {
      const record = await queryById({ id: data.record.id });
      await setFieldsValue({
        ...record,
        priceFen: fenToYuan(record?.priceFen) ?? 0,
        originalPriceFen: fenToYuan(record?.originalPriceFen),
        freightFen: fenToYuan(record?.freightFen) ?? 0,
      });
    }
  });
  const getTitle = computed(() => (!unref(isUpdate) ? '新增商品' : '编辑商品'));

  async function handleSubmit() {
    try {
      const values = await validate();
      setModalProps({ confirmLoading: true });
      await saveOrUpdate(
        {
          ...values,
          priceFen: yuanToFen(values.priceFen) ?? 0,
          originalPriceFen: yuanToFen(values.originalPriceFen) ?? null,
          freightFen: yuanToFen(values.freightFen) ?? 0,
        },
        isUpdate.value,
      );
      closeModal();
      emit('success');
    } finally {
      setModalProps({ confirmLoading: false });
    }
  }
</script>

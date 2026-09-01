<template>
  <BasicModal v-bind="$attrs" @register="registerModal" :title="getTitle" @ok="handleSubmit" :width="640">
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>
<script lang="ts" setup>
  import { ref, computed, unref } from 'vue';
  import { BasicModal, useModalInner } from '/@/components/Modal';
  import { BasicForm, useForm } from '/@/components/Form/index';
  import { fenToYuan, formSchema, yuanToFen } from './memberPlan.data';
  import { saveOrUpdate, queryById } from './memberPlan.api';

  const emit = defineEmits(['success', 'register']);
  const isUpdate = ref(true);
  const [registerForm, { resetFields, setFieldsValue, validate }] = useForm({
    schemas: formSchema,
    showActionButtonGroup: false,
    labelWidth: 120,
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
      });
    }
  });
  const getTitle = computed(() => (!unref(isUpdate) ? '新增套餐' : '编辑套餐'));

  async function handleSubmit() {
    try {
      const values = await validate();
      setModalProps({ confirmLoading: true });
      await saveOrUpdate(
        {
          ...values,
          priceFen: yuanToFen(values.priceFen) ?? 0,
          originalPriceFen: yuanToFen(values.originalPriceFen) ?? null,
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

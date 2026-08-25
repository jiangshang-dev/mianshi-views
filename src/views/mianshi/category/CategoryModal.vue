<template>
  <BasicModal v-bind="$attrs" @register="registerModal" :title="getTitle" @ok="handleSubmit" :width="800">
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>
<script lang="ts" setup>
  import { ref, computed, unref } from 'vue';
  import { BasicModal, useModalInner } from '/@/components/Modal';
  import { BasicForm, useForm } from '/@/components/Form/index';
  import { formSchema } from './category.data';
  import { saveOrUpdate, queryById, isUploadedIcon } from './category.api';

  const emit = defineEmits(['success', 'register']);
  const isUpdate = ref(true);
  const originalIcon = ref('');
  const [registerForm, { resetFields, setFieldsValue, validate }] = useForm({
    schemas: formSchema,
    showActionButtonGroup: false,
    labelWidth: 110,
  });
  const [registerModal, { setModalProps, closeModal }] = useModalInner(async (data) => {
    await resetFields();
    originalIcon.value = '';
    setModalProps({ confirmLoading: false });
    isUpdate.value = !!data?.isUpdate;
    if (unref(isUpdate)) {
      const record = await queryById({ id: data.record.id });
      originalIcon.value = record?.icon || '';
      if (isUploadedIcon(record?.icon)) {
        await setFieldsValue({ ...record });
      } else {
        await setFieldsValue({ ...record, icon: undefined });
      }
    }
  });
  const getTitle = computed(() => (!unref(isUpdate) ? '新增题库分类' : '编辑题库分类'));

  async function handleSubmit() {
    try {
      const values = await validate();
      const uploaded = (values.icon || '').toString().trim();
      setModalProps({ confirmLoading: true });
      await saveOrUpdate({ ...values, icon: uploaded || originalIcon.value || '📘' }, isUpdate.value);
      closeModal();
      emit('success');
    } finally {
      setModalProps({ confirmLoading: false });
    }
  }
</script>

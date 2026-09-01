<template>
  <BasicModal v-bind="$attrs" @register="registerModal" :title="getTitle" @ok="handleSubmit" :width="640">
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>
<script lang="ts" setup>
  import { ref, computed, unref } from 'vue';
  import { BasicModal, useModalInner } from '/@/components/Modal';
  import { BasicForm, useForm } from '/@/components/Form/index';
  import { formSchema, pcaCodeToNames, pcaNamesToCode } from './mallAddress.data';
  import { saveOrUpdate, queryById } from './mallAddress.api';

  const emit = defineEmits(['success', 'register']);
  const isUpdate = ref(true);
  const [registerForm, { resetFields, setFieldsValue, validate }] = useForm({
    schemas: formSchema,
    showActionButtonGroup: false,
    labelWidth: 110,
  });
  const [registerModal, { setModalProps, closeModal }] = useModalInner(async (data) => {
    await resetFields();
    setModalProps({ confirmLoading: false });
    isUpdate.value = !!data?.isUpdate;
    if (unref(isUpdate)) {
      const record = await queryById({ id: data.record.id });
      await setFieldsValue({
        ...record,
        pca: pcaNamesToCode(record?.province, record?.city, record?.district),
        isDefault: record?.isDefault === 1 || record?.isDefault === '1' ? 1 : 0,
      });
    }
  });
  const getTitle = computed(() => (!unref(isUpdate) ? '新增地址' : '编辑地址'));

  async function handleSubmit() {
    try {
      const values = await validate();
      setModalProps({ confirmLoading: true });
      const pcaCode = values.pca;
      const rest = { ...values };
      delete rest.pca;
      const regionNames = pcaCodeToNames(pcaCode);
      await saveOrUpdate(
        {
          ...rest,
          province: regionNames.province,
          city: regionNames.city,
          district: regionNames.district,
          isDefault: values.isDefault === 1 || values.isDefault === '1' || values.isDefault === true ? 1 : 0,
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

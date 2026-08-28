<template>
  <BasicModal
    v-bind="$attrs"
    @register="registerModal"
    :title="getTitle"
    :showOkBtn="!isDetail"
    :okText="isDetail ? undefined : '确定'"
    cancelText="关闭"
    :width="800"
    destroyOnClose
    @ok="handleSubmit"
  >
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>
<script lang="ts" setup>
  import { ref, computed, unref } from 'vue';
  import { BasicModal, useModalInner } from '/@/components/Modal';
  import { BasicForm, useForm } from '/@/components/Form/index';
  import { formSchema } from './resume.data';
  import { saveOrUpdate, queryById } from './resume.api';

  const emit = defineEmits(['success', 'register']);
  const isUpdate = ref(true);
  const isDetail = ref(true);
  const [registerForm, { resetFields, setFieldsValue, validate }] = useForm({
    schemas: formSchema,
    showActionButtonGroup: false,
    labelWidth: 110,
  });
  const [registerModal, { setModalProps, closeModal }] = useModalInner(async (data) => {
    await resetFields();
    isDetail.value = data?.isDetail !== false;
    isUpdate.value = !!data?.isUpdate;
    setModalProps({ confirmLoading: false, showOkBtn: !unref(isDetail) });
    if (unref(isUpdate) || unref(isDetail)) {
      const row = data?.record || {};
      const record = await queryById({ id: row.id });
      const fileUrl = record.fileUrl || row.fileUrl;
      const fileName = record.fileName || row.fileName;
      await setFieldsValue({
        ...row,
        ...record,
        username: record.username || row.username,
        fileUrl: fileUrl
          ? [{ fileName: fileName || fileUrl.substring(fileUrl.lastIndexOf('/') + 1), filePath: fileUrl }]
          : [],
      });
    }
  });
  const getTitle = computed(() => {
    if (unref(isDetail)) {
      return '简历详情';
    }
    return unref(isUpdate) ? '编辑简历管理' : '新增简历管理';
  });

  async function handleSubmit() {
    if (unref(isDetail)) {
      closeModal();
      return;
    }
    try {
      const values = await validate();
      setModalProps({ confirmLoading: true });
      await saveOrUpdate(values, isUpdate.value);
      closeModal();
      emit('success');
    } finally {
      setModalProps({ confirmLoading: false });
    }
  }
</script>

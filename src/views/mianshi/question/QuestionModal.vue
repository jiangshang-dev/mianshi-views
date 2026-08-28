<template>
  <BasicModal v-bind="$attrs" @register="registerModal" :title="getTitle" @ok="handleSubmit" :width="960" :defaultFullscreen="false">
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>
<script lang="ts" setup>
  import { ref, computed, unref } from 'vue';
  import { BasicModal, useModalInner } from '/@/components/Modal';
  import { BasicForm, useForm } from '/@/components/Form/index';
  import { formSchema, parseJsonList, parseUrlLines, toJsonList, toUrlJson } from './question.data';
  import { saveOrUpdate, queryById } from './question.api';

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
        tags: parseJsonList(record.tags),
        knowledgePoints: parseJsonList(record.knowledgePoints),
        bilibiliUrls: parseUrlLines(record.bilibiliUrls).join('\n'),
      });
    }
  });
  const getTitle = computed(() => (!unref(isUpdate) ? '新增题目' : '编辑题目'));

  async function handleSubmit() {
    try {
      const values = await validate();
      setModalProps({ confirmLoading: true });
      await saveOrUpdate(
        {
          ...values,
          tags: toJsonList(values.tags),
          knowledgePoints: toJsonList(values.knowledgePoints),
          bilibiliUrls: toUrlJson(values.bilibiliUrls),
        },
        isUpdate.value
      );
      closeModal();
      emit('success');
    } finally {
      setModalProps({ confirmLoading: false });
    }
  }
</script>

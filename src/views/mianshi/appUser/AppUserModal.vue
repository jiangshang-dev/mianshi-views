<template>
  <BasicModal v-bind="$attrs" @register="registerModal" :title="getTitle" @ok="handleSubmit" :width="800">
    <BasicForm @register="registerForm" />
  </BasicModal>
</template>
<script lang="ts" setup>
  import { ref, computed, unref } from 'vue';
  import { BasicModal, useModalInner } from '/@/components/Modal';
  import { BasicForm, useForm } from '/@/components/Form/index';
  import { formSchema, isMemberActive, memberExpireForPlan } from './appUser.data';
  import { saveOrUpdate, queryById } from './appUser.api';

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
        memberStatus: isMemberActive(record) ? 1 : 0,
        memberPlanCode: record?.memberPlanCode || 'lifetime',
      });
    }
  });
  const getTitle = computed(() => (!unref(isUpdate) ? '新增App用户' : '编辑App用户'));

  async function handleSubmit() {
    try {
      const values = await validate();
      setModalProps({ confirmLoading: true });
      const memberOn = Number(values.memberStatus) === 1;
      const planCode = values.memberPlanCode || 'lifetime';
      await saveOrUpdate(
        {
          ...values,
          memberStatus: memberOn ? 1 : 0,
          memberPlanCode: planCode,
          memberExpireTime: memberOn ? memberExpireForPlan(planCode, values.memberExpireTime) : values.memberExpireTime,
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

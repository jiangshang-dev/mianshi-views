<template>
  <BasicModal v-bind="$attrs" @register="registerModal" :title="getTitle" @ok="handleSubmit" :width="960">
    <BasicForm @register="registerForm" />
    <div v-if="panLinks.length" class="pan-block">
      <div class="pan-title">网盘链接</div>
      <div v-for="link in panLinks" :key="link.resourceId" class="pan-row">
        <a-tag color="blue">{{ panNames[link.panType] || '网盘' }}</a-tag>
        <a-tag color="green">{{ accessNames[link.accessType] || link.accessType }}</a-tag>
        <a :href="link.url" target="_blank" rel="noopener noreferrer" class="pan-url">{{ link.url }}</a>
        <span v-if="link.code" class="pan-code">提取码：{{ link.code }}</span>
      </div>
    </div>
  </BasicModal>
</template>
<script lang="ts" setup>
  import { ref, computed, unref } from 'vue';
  import { BasicModal, useModalInner } from '/@/components/Modal';
  import { BasicForm, useForm } from '/@/components/Form/index';
  import { formSchema } from './blogArticle.data';
  import { saveOrUpdate, queryById, queryPanLinks } from './blogArticle.api';

  interface PanLinkRow {
    resourceId: string;
    panType?: string;
    accessType?: string;
    url: string;
    code?: string;
  }

  const emit = defineEmits(['success', 'register']);
  const isUpdate = ref(true);
  const panLinks = ref<PanLinkRow[]>([]);
  const panNames: Record<string, string> = {
    BAIDU: '百度网盘',
    QUARK: '夸克网盘',
    ALIYUN: '阿里云盘',
    OTHER: '网盘',
  };
  const accessNames: Record<string, string> = {
    FREE: '免费',
    PLATFORM_VIP: '平台会员',
    SPACE_VIP: '空间会员',
  };
  const [registerForm, { resetFields, setFieldsValue, validate }] = useForm({
    schemas: formSchema,
    showActionButtonGroup: false,
    labelWidth: 110,
  });
  const [registerModal, { setModalProps, closeModal }] = useModalInner(async (data) => {
    await resetFields();
    setModalProps({ confirmLoading: false });
    isUpdate.value = !!data?.isUpdate;
    panLinks.value = [];
    if (unref(isUpdate)) {
      const record = await queryById({ id: data.record.id });
      await setFieldsValue({ ...record });
      panLinks.value = (await queryPanLinks(data.record.id).catch(() => [])) || [];
    }
  });
  const getTitle = computed(() => (!unref(isUpdate) ? '新增专栏文章' : '编辑专栏文章'));

  async function handleSubmit() {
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
<style lang="less" scoped>
  .pan-block {
    margin-top: 12px;
    padding-top: 12px;
    border-top: 1px dashed #e8eef5;
  }
  .pan-title {
    margin-bottom: 8px;
    font-weight: 600;
    color: #1f2d3d;
  }
  .pan-row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
    padding: 6px 0;
    font-size: 13px;
  }
  .pan-url {
    word-break: break-all;
    color: #1e80ff;
  }
  .pan-code {
    color: #64748b;
  }
</style>

<template>
  <BasicModal
    v-bind="$attrs"
    @register="registerModal"
    :title="getTitle"
    :width="820"
    @ok="handleSubmit"
  >
    <BasicForm @register="registerForm">
      <template #videoUpload>
        <div class="video-uploader">
          <a-input :value="videoUrl" readonly placeholder="上传视频后自动回填播放地址">
            <template #addonAfter>
              <a v-if="videoUrl" href="javascript:;" @click="previewVideo">预览</a>
            </template>
          </a-input>
          <div class="video-actions">
            <a-button type="primary" ghost preIcon="ant-design:cloud-upload-outlined" @click="vodOpen = true">
              {{ videoUrl ? '重新上传视频' : '上传视频' }}
            </a-button>
            <span v-if="vodVideoId" class="vid">VOD ID：{{ vodVideoId }}</span>
            <span v-else class="tip">支持 MP4/MOV 等格式，分片上传、断点续传</span>
          </div>
        </div>
      </template>
    </BasicForm>

    <a-modal
      v-model:open="vodOpen"
      title="上传视频"
      width="720px"
      :footer="null"
      destroy-on-close
      @cancel="vodOpen = false"
    >
      <ChunkUploadPanel :default-title="currentTitle" biz="mianshi/video" @success="handleUploadSuccess" />
    </a-modal>
  </BasicModal>
</template>

<script lang="ts" setup>
  import { computed, ref, unref } from 'vue';
  import { BasicModal, useModalInner } from '/@/components/Modal';
  import { BasicForm, useForm } from '/@/components/Form/index';
  import ChunkUploadPanel from '/@/components/Upload/ChunkUploadPanel.vue';
  import { useMessage } from '/@/hooks/web/useMessage';
  import { formSchema, queryVideo, saveOrUpdateVideo } from './video.data';

  const emit = defineEmits(['success', 'register']);
  const { createMessage } = useMessage();
  const isUpdate = ref(false);
  const vodOpen = ref(false);
  const videoUrl = ref('');
  const objectKey = ref('');
  const vodVideoId = ref('');
  const currentTitle = ref('');

  const [registerForm, { resetFields, setFieldsValue, validate, getFieldsValue }] = useForm({
    schemas: formSchema,
    showActionButtonGroup: false,
    labelWidth: 100,
    baseColProps: { span: 24 },
  });

  const getTitle = computed(() => (unref(isUpdate) ? '编辑视频' : '新增视频'));

  const [registerModal, { setModalProps, closeModal }] = useModalInner(async (data) => {
    await resetFields();
    setModalProps({ confirmLoading: false });
    isUpdate.value = !!data?.isUpdate;
    vodOpen.value = false;
    videoUrl.value = '';
    objectKey.value = '';
    vodVideoId.value = '';
    currentTitle.value = '';
    if (unref(isUpdate)) {
      const record = await queryVideo(data.record.id);
      if (record) {
        await setFieldsValue({ ...record });
        videoUrl.value = record.videoUrl || '';
        objectKey.value = record.objectKey || '';
        vodVideoId.value = record.vodVideoId || '';
        currentTitle.value = record.title || '';
      }
    } else if (data?.autoUpload) {
      vodOpen.value = true;
    }
  });

  async function handleUploadSuccess(payload: {
    fileUrl: string;
    objectKey: string;
    fileName: string;
    fileSize: number;
    title: string;
  }) {
    videoUrl.value = payload.fileUrl;
    objectKey.value = payload.objectKey;
    if (payload.title && !currentTitle.value) {
      currentTitle.value = payload.title;
    }
    const values: any = getFieldsValue();
    const patch: Record<string, any> = {
      videoUrl: payload.fileUrl,
      objectKey: payload.objectKey,
      storageType: 'rustfs',
    };
    if (!values.title) {
      patch.title = payload.title || payload.fileName;
    }
    await setFieldsValue(patch);
    vodOpen.value = false;
    createMessage.success('视频上传成功');
  }

  function previewVideo() {
    if (videoUrl.value) {
      window.open(videoUrl.value, '_blank', 'noopener,noreferrer');
    }
  }

  async function handleSubmit() {
    const values: any = await validate();
    if (!videoUrl.value) {
      createMessage.warning('请上传视频文件');
      return;
    }
    setModalProps({ confirmLoading: true });
    try {
      await saveOrUpdateVideo(
        {
          ...values,
          videoUrl: videoUrl.value,
          objectKey: objectKey.value || values.objectKey,
          storageType: values.storageType || 'rustfs',
          vodVideoId: vodVideoId.value,
          publishTime: values.publishTime || undefined,
        },
        unref(isUpdate),
      );
      closeModal();
      emit('success');
    } finally {
      setModalProps({ confirmLoading: false });
    }
  }
</script>

<style scoped>
  .video-uploader {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .video-actions {
    display: flex;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
  }
  .vid {
    color: #8c8c8c;
    font-size: 12px;
  }
  .tip {
    color: #bfbfbf;
    font-size: 12px;
  }
</style>

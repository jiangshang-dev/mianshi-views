<template>
  <div class="chunk-uploader">
    <a-form layout="vertical">
      <a-form-item label="视频标题" required>
        <a-input v-model:value="title" :disabled="uploading" placeholder="请输入视频标题" allow-clear />
      </a-form-item>

      <a-form-item label="视频文件" required>
        <div
          class="dropzone"
          :class="{ 'is-dragover': dragOver, 'has-file': !!file }"
          @dragover.prevent="dragOver = true"
          @dragleave.prevent="dragOver = false"
          @drop.prevent="onDrop"
        >
          <template v-if="!file">
            <Icon icon="ant-design:cloud-upload-outlined" :size="42" color="#1677ff" />
            <p class="drop-title">拖拽视频到此处，或点击选择文件</p>
            <p class="drop-tip">支持 MP4 / MOV / WEBM 等格式，分片上传、断点续传</p>
            <a-upload :before-upload="selectFile" :show-upload-list="false" accept="video/*" :disabled="uploading">
              <a-button type="primary" ghost>选择视频</a-button>
            </a-upload>
          </template>

          <template v-else>
            <div class="file-card">
              <div class="file-icon">
                <Icon icon="ant-design:video-camera-outlined" :size="26" />
              </div>
              <div class="file-meta">
                <div class="file-name" :title="file.name">{{ file.name }}</div>
                <div class="file-size">{{ formatSize(file.size) }} · {{ totalParts }} 个分片</div>
              </div>
              <a-button v-if="!uploading" type="text" danger @click="reset">
                <Icon icon="ant-design:delete-outlined" />
              </a-button>
            </div>
          </template>
        </div>
      </a-form-item>
    </a-form>

    <div v-if="file" class="actions">
      <a-space>
        <a-button v-if="!uploading" type="primary" :disabled="!file" @click="start">
          {{ progress > 0 && progress < 100 ? '继续上传' : '开始上传' }}
        </a-button>
        <a-button v-else danger ghost @click="pause">暂停</a-button>
        <a-button v-if="uploading || progress > 0" :disabled="uploading" @click="cancel">取消上传</a-button>
      </a-space>
      <span class="speed" v-if="uploading">{{ speedText }}</span>
    </div>

    <div v-if="stage !== 'idle'" class="progress-panel">
      <div class="progress-header">
        <span class="progress-title">上传进度</span>
        <span class="progress-stage">{{ stageText }}</span>
      </div>
      <a-progress
        :percent="Math.round(progress)"
        :status="progressStatus"
        :stroke-color="{ from: '#69b1ff', to: '#1677ff' }"
      />
      <div class="progress-message">{{ message }}</div>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import { computed, ref } from 'vue';
  import { Icon } from '/@/components/Icon';
  import { defHttp } from '/@/utils/http/axios';
  import { useMessage } from '/@/hooks/web/useMessage';

  const props = withDefaults(
    defineProps<{
      defaultTitle?: string;
      biz?: string;
      chunkSize?: number;
      concurrency?: number;
    }>(),
    {
      defaultTitle: '',
      biz: 'mianshi/video',
      chunkSize: 5 * 1024 * 1024,
      concurrency: 3,
    },
  );

  const emit = defineEmits<{
    (e: 'success', payload: { fileUrl: string; objectKey: string; fileName: string; fileSize: number; title: string }): void;
  }>();

  const { createMessage } = useMessage();
  const title = ref(props.defaultTitle);
  const file = ref<File | null>(null);
  const dragOver = ref(false);
  const uploading = ref(false);
  const paused = ref(false);
  const progress = ref(0);
  const message = ref('');
  const stage = ref<'idle' | 'init' | 'uploading' | 'success' | 'error'>('idle');

  let uploadId = '';
  let uploadedBytes = 0;
  let startTs = 0;

  const totalParts = computed(() => (file.value ? Math.ceil(file.value.size / props.chunkSize) : 0));
  const stageText = computed(() => {
    const map: Record<string, string> = { idle: '待上传', init: '初始化', uploading: '传输中', success: '已完成', error: '失败' };
    return map[stage.value] || '';
  });
  const progressStatus = computed(() => (stage.value === 'error' ? 'exception' : stage.value === 'success' ? 'success' : 'active'));
  const speedText = computed(() => {
    const seconds = (Date.now() - startTs) / 1000;
    if (!seconds || !uploadedBytes) return '';
    return `${formatSize(uploadedBytes / seconds)}/s`;
  });

  function selectFile(f: File) {
    file.value = f;
    if (!title.value) {
      title.value = f.name.replace(/\.[^/.]+$/, '');
    }
    resetState();
    return false;
  }

  function onDrop(e: DragEvent) {
    dragOver.value = false;
    const f = e.dataTransfer?.files?.[0];
    if (f) selectFile(f);
  }

  function resetState() {
    uploadId = '';
    uploadedBytes = 0;
    progress.value = 0;
    message.value = '';
    stage.value = 'idle';
    paused.value = false;
  }

  function reset() {
    resetState();
    file.value = null;
  }

  async function initSession() {
    const f = file.value!;
    stage.value = 'init';
    message.value = '正在初始化上传任务...';
    const info: any = await defHttp.post({
      url: '/sys/common/upload/init',
      params: {
        fileName: f.name,
        fileSize: f.size,
        chunkSize: props.chunkSize,
        biz: props.biz,
        contentType: f.type || 'application/octet-stream',
        fingerprint: `${f.name}_${f.size}_${f.lastModified}`,
      },
    });
    uploadId = info.uploadId;
    const uploaded: number[] = info.uploadedParts || [];
    const chunk = Number(info.chunkSize || props.chunkSize);
    uploadedBytes = uploaded.reduce((sum, n) => sum + Math.min(chunk, f.size - (n - 1) * chunk), 0);
    progress.value = Math.min(99, (uploadedBytes / f.size) * 100);
    return { uploaded, chunk };
  }

  async function uploadOne(partNumber: number, chunk: number) {
    const f = file.value!;
    const begin = (partNumber - 1) * chunk;
    const blob = f.slice(begin, Math.min(begin + chunk, f.size));
    const partFile = new File([blob], `${f.name}.part${partNumber}`, { type: f.type });
    const res: any = await defHttp.uploadFile(
      { url: '/sys/common/upload/chunk' },
      { file: partFile, filename: 'chunk', data: { uploadId, partNumber } },
      { isReturnResponse: true },
    );
    if (res && res.success === false) {
      throw new Error(res.message || `分片 ${partNumber} 上传失败`);
    }
    uploadedBytes += blob.size;
    progress.value = Math.min(99, (uploadedBytes / f.size) * 100);
    message.value = `已上传 ${formatSize(uploadedBytes)} / ${formatSize(f.size)}`;
  }

  async function start() {
    if (!file.value) return;
    if (!title.value.trim()) {
      createMessage.warning('请输入视频标题');
      return;
    }
    uploading.value = true;
    paused.value = false;
    startTs = Date.now();
    try {
      const { uploaded, chunk } = await initSession();
      const done = new Set(uploaded);
      const pending: number[] = [];
      for (let i = 1; i <= totalParts.value; i++) {
        if (!done.has(i)) pending.push(i);
      }
      stage.value = 'uploading';
      message.value = pending.length ? '开始上传...' : '所有分片已上传，正在合并...';
      let cursor = 0;
      const workers = Array.from({ length: Math.min(props.concurrency, Math.max(pending.length, 1)) }).map(async () => {
        while (!paused.value && cursor < pending.length) {
          const n = pending[cursor++];
          await uploadOne(n, chunk);
        }
      });
      await Promise.all(workers);
      if (paused.value) {
        uploading.value = false;
        message.value = '已暂停，点击“继续上传”从断点恢复';
        return;
      }
      stage.value = 'success';
      progress.value = 100;
      const done_: any = await defHttp.post({ url: `/sys/common/upload/complete?uploadId=${uploadId}` });
      message.value = '上传完成';
      createMessage.success('视频上传成功');
      emit('success', {
        fileUrl: done_.fileUrl,
        objectKey: done_.objectKey,
        fileName: done_.fileName,
        fileSize: done_.fileSize,
        title: title.value.trim(),
      });
    } catch (e: any) {
      stage.value = 'error';
      message.value = e?.message || '上传失败';
      createMessage.error(message.value);
    } finally {
      uploading.value = false;
    }
  }

  function pause() {
    paused.value = true;
    uploading.value = false;
    message.value = '正在暂停，已上传分片会保留';
  }

  async function cancel() {
    if (uploadId) {
      try {
        await defHttp.post({ url: `/sys/common/upload/abort?uploadId=${uploadId}` });
      } catch {
        // ignore
      }
    }
    reset();
  }

  function formatSize(size: number) {
    if (!size) return '0 B';
    const units = ['B', 'KB', 'MB', 'GB'];
    let value = size;
    let i = 0;
    while (value >= 1024 && i < units.length - 1) {
      value /= 1024;
      i++;
    }
    return `${value.toFixed(i === 0 ? 0 : 1)} ${units[i]}`;
  }
</script>

<style scoped lang="less">
  .chunk-uploader {
    padding: 2px 0;
  }
  .dropzone {
    border: 1.5px dashed #d9d9d9;
    border-radius: 10px;
    padding: 24px 18px;
    text-align: center;
    background: #fafafa;
    transition: all 0.2s ease;

    &.is-dragover,
    &:hover {
      border-color: #1677ff;
      background: #f0f7ff;
    }

    &.has-file {
      padding: 14px;
      text-align: left;
    }
  }
  .drop-title {
    margin: 10px 0 4px;
    font-size: 14px;
    font-weight: 500;
    color: #333;
  }
  .drop-tip {
    margin: 0 0 14px;
    font-size: 12px;
    color: #999;
  }
  .file-card {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .file-icon {
    width: 44px;
    height: 44px;
    border-radius: 9px;
    background: linear-gradient(135deg, #69b1ff, #1677ff);
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  .file-meta {
    flex: 1;
    min-width: 0;
  }
  .file-name {
    font-size: 13px;
    font-weight: 600;
    color: #333;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .file-size {
    margin-top: 4px;
    font-size: 12px;
    color: #888;
  }
  .actions {
    margin-top: 8px;
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .speed {
    font-size: 12px;
    color: #1677ff;
  }
  .progress-panel {
    margin-top: 16px;
    padding: 14px;
    border-radius: 10px;
    background: #fff;
    border: 1px solid #f0f0f0;
  }
  .progress-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10px;
  }
  .progress-title {
    font-size: 13px;
    font-weight: 600;
    color: #333;
  }
  .progress-stage {
    font-size: 12px;
    color: #1677ff;
    background: #eaf3ff;
    padding: 2px 10px;
    border-radius: 999px;
  }
  .progress-message {
    margin-top: 8px;
    font-size: 12px;
    color: #666;
  }
</style>

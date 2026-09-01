<template>
  <div>
    <a-card title="智能整理题库" :bordered="false">
      <a-alert
        type="info"
        show-icon
        style="margin-bottom: 16px"
        message="不再上网搜索。选择知识库里的 PDF / 文档，再额外上传面试题截图，由大模型生成题目、答案和面试官追问。默认下架，请到题目管理抽检后启用。"
      />
      <a-alert
        v-if="running"
        type="warning"
        show-icon
        style="margin-bottom: 16px"
        :message="liveMessage"
      />
      <a-form :model="form" layout="vertical">
        <a-row :gutter="16">
          <a-col :span="6">
            <a-form-item label="分区" required>
              <a-select
                v-model:value="form.groupName"
                :options="groupOptions"
                placeholder="请选择分区"
                allow-clear
                @change="onGroupChange"
              />
            </a-form-item>
          </a-col>
          <a-col :span="6">
            <a-form-item label="分类" required>
              <a-select
                v-model:value="form.categoryId"
                :options="categoryOptions"
                :placeholder="form.groupName ? '请选择分类' : '请先选择分区'"
                :disabled="!form.groupName"
                allow-clear
                show-search
                option-filter-prop="label"
              />
            </a-form-item>
          </a-col>
          <a-col :span="6">
            <a-form-item label="数量上限">
              <a-input-number v-model:value="form.limitNum" :min="5" :max="200" style="width: 100%" />
            </a-form-item>
          </a-col>
          <a-col :span="6">
            <a-form-item label="每题追问数">
              <a-input-number v-model:value="form.followUpNum" :min="0" :max="5" style="width: 100%" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item label="知识库素材" extra="先到「内容管理 → 知识库」上传 PDF / Word / 截图，这里勾选即可复用。">
              <a-select
                v-model:value="form.materialIds"
                mode="multiple"
                show-search
                option-filter-prop="label"
                :options="materialOptions"
                placeholder="选择知识库文件"
                allow-clear
              />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item label="额外截图" extra="这次生成专用的网站面试题截图，不写入知识库。">
              <JUpload
                v-model:value="form.extraFiles"
                :fileType="uploadImage"
                :maxCount="8"
                bizPath="mianshi/collect"
                text="上传截图"
              />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item label="生成方式">
              <a-checkbox v-model:checked="form.extractFromMaterial">提取素材原题</a-checkbox>
              <a-checkbox v-model:checked="form.expandFromMaterial">根据素材扩展新题</a-checkbox>
            </a-form-item>
          </a-col>
          <a-col :span="6">
            <a-form-item label="入库状态">
              <a-radio-group v-model:value="form.publishStatus">
                <a-radio :value="0">下架（推荐）</a-radio>
                <a-radio :value="1">直接发布</a-radio>
              </a-radio-group>
            </a-form-item>
          </a-col>
          <a-col :span="6" style="display: flex; align-items: flex-end; padding-bottom: 24px">
            <a-button type="primary" :loading="running" @click="handleRun">开始生成</a-button>
          </a-col>
        </a-row>
      </a-form>
    </a-card>
    <a-card title="生成记录" :bordered="false" style="margin-top: 12px">
      <BasicTable @register="registerTable" />
    </a-card>
  </div>
</template>
<script lang="ts" name="mianshi-collect" setup>
  import { computed, onMounted, onUnmounted, reactive, ref } from 'vue';
  import { message } from 'ant-design-vue';
  import { BasicTable } from '/@/components/Table';
  import { useListPage } from '/@/hooks/system/useListPage';
  import JUpload from '/@/components/Form/src/jeecg/components/JUpload/JUpload.vue';
  import { UploadTypeEnum } from '/@/components/Form/src/jeecg/components/JUpload';
  import { listAllGroups } from '../categoryGroup/categoryGroup.api';
  import { listCategoriesByGroup } from '../category/category.api';
  import { listOptions } from '../material/material.api';
  import { collectProgressUrl, getLatest, list, runCollect } from './collect.api';
  import { columns, searchFormSchema } from './collect.data';

  const uploadImage = UploadTypeEnum.image;
  const running = ref(false);
  const live = ref({
    insertedCount: 0,
    rawCount: 0,
    skippedCount: 0,
    limitNum: 20,
    message: '正在根据素材生成题目…',
  });
  const liveMessage = computed(
    () =>
      // 产出=进入验收的条数；模型空 JSON 时产出/跳过都是 0，message 才会写「第 x/n 段」
      `整理中：已入库 ${live.value.insertedCount}/${live.value.limitNum}，产出 ${live.value.rawCount}，跳过 ${live.value.skippedCount}。${live.value.message}`,
  );
  const groupOptions = ref<any[]>([]);
  const categoryOptions = ref<any[]>([]);
  const materialOptions = ref<any[]>([]);
  let eventSource: EventSource | null = null;

  const form = reactive({
    groupName: undefined as string | undefined,
    categoryId: undefined as string | undefined,
    materialIds: [] as string[],
    extraFiles: '',
    limitNum: 20,
    followUpNum: 3,
    extractFromMaterial: true,
    expandFromMaterial: true,
    publishStatus: 0,
  });

  const { tableContext } = useListPage({
    designScope: 'mianshi-collect',
    tableProps: {
      title: '生成记录',
      api: list,
      columns,
      formConfig: { schemas: searchFormSchema },
      showIndexColumn: true,
      showActionColumn: false,
    },
  });
  const [registerTable, { reload }] = tableContext;

  onMounted(async () => {
    groupOptions.value = await listAllGroups();
    await loadMaterials();
    await checkRunning();
  });

  onUnmounted(() => closeProgress());

  async function loadMaterials() {
    const rows = await listOptions();
    materialOptions.value = (rows || []).map((item) => ({
      label: `${item.name || item.fileName}（${item.fileType || '文件'}）`,
      value: item.id,
    }));
  }

  async function onGroupChange() {
    form.categoryId = undefined;
    categoryOptions.value = [];
    if (!form.groupName) {
      return;
    }
    const list = await listCategoriesByGroup({ groupName: form.groupName });
    categoryOptions.value = (list || []).map((item) => ({
      label: item.label || item.name,
      value: item.id,
    }));
  }

  async function handleRun() {
    if (!form.groupName) {
      message.warning('请选择分区');
      return;
    }
    if (!form.categoryId) {
      message.warning('请选择要写入的分类');
      return;
    }
    if ((!form.materialIds || form.materialIds.length === 0) && !form.extraFiles) {
      message.warning('请选择知识库文件，或额外上传截图');
      return;
    }
    if (!form.extractFromMaterial && !form.expandFromMaterial) {
      message.warning('请至少勾选一种生成方式');
      return;
    }
    running.value = true;
    live.value = {
      insertedCount: 0,
      rawCount: 0,
      skippedCount: 0,
      limitNum: form.limitNum || 20,
      message: '正在根据素材生成题目…',
    };
    try {
      const task = await runCollect({
        groupName: form.groupName,
        categoryId: form.categoryId,
        materialIds: form.materialIds,
        extraFiles: form.extraFiles,
        limitNum: form.limitNum,
        followUpNum: form.followUpNum,
        extractFromMaterial: form.extractFromMaterial,
        expandFromMaterial: form.expandFromMaterial,
        publishStatus: form.publishStatus,
      });
      await reload();
      listenProgress(task?.id);
      message.info('正在开始生成，请稍等...');
    } catch (e) {
      running.value = false;
    }
  }

  async function checkRunning() {
    try {
      const latest = await getLatest();
      if (latest?.status === 'running' && latest.alive) {
        running.value = true;
        applyProgress(latest);
        listenProgress(latest.id);
      }
    } catch {
      // ignore
    }
  }

  function listenProgress(taskId?: string) {
    closeProgress();
    if (!taskId) {
      return;
    }
    eventSource = new EventSource(collectProgressUrl(taskId));
    const onPayload = (ev: MessageEvent) => {
      if (!ev?.data) {
        return;
      }
      try {
        const data = typeof ev.data === 'string' ? JSON.parse(ev.data) : ev.data;
        applyProgress(data);
        const finished = (data.status && data.status !== 'running') || data.alive === false;
        if (finished) {
          const wasRunning = running.value;
          running.value = false;
          closeProgress();
          if (wasRunning) {
            reload();
            if (data.status === 'success') {
              message.success(data.message || '生成完成');
            } else if (data.status === 'fail') {
              message.error(data.message || '生成失败');
            }
          }
        }
      } catch {
        // ignore malformed chunk
      }
    };
    eventSource.addEventListener('progress', onPayload);
    eventSource.addEventListener('done', onPayload);
    eventSource.onerror = () => {
      // 浏览器会自动重连；任务结束后由 progress/done 关闭
    };
  }

  function applyProgress(data: any) {
    if (!data) {
      return;
    }
    live.value = {
      insertedCount: data.insertedCount || 0,
      rawCount: data.rawCount || 0,
      skippedCount: data.skippedCount || 0,
      limitNum: data.limitNum || form.limitNum || 20,
      message: data.message || live.value.message,
    };
  }

  function closeProgress() {
    if (eventSource) {
      eventSource.close();
      eventSource = null;
    }
  }
</script>

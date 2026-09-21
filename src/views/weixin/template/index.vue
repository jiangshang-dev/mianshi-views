<template>
  <a-card title="模板库">
    <div class="query-bar">
      <a-select v-model:value="query.industry" allow-clear placeholder="行业" style="width: 180px" :options="industryOptions" show-search option-filter-prop="label" />
      <a-input v-model:value="query.name" allow-clear placeholder="名称" style="width: 180px" @press-enter="load" />
      <a-input v-model:value="query.title" allow-clear placeholder="标题" style="width: 220px" @press-enter="load" />
      <a-button type="primary" @click="load">查询</a-button>
      <a-button @click="resetQuery">重置</a-button>
    </div>
    <div class="toolbar">
      <a-button type="primary" @click="openCreate">新建模板</a-button>
      <a-button :loading="importing" @click="importBuiltin">导入内置模板</a-button>
      <a-button @click="openIndustry">维护行业</a-button>
      <a-button danger :disabled="!selectedRowKeys.length" @click="removeBatch">批量删除</a-button>
      <span class="hint">启用后，写草稿点「模板」即可引用。每个租户各自维护。</span>
    </div>
    <a-table
      :data-source="records"
      :columns="columns"
      row-key="id"
      :loading="loading"
      :pagination="{ pageSize: 10, showSizeChanger: true, showTotal: (total) => `共 ${total} 条` }"
      :row-selection="{ selectedRowKeys, onChange: onSelectChange }"
    >
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'status'">
          <a-tag :color="record.status === 1 ? 'green' : 'default'">{{ record.status === 1 ? '启用' : '停用' }}</a-tag>
        </template>
        <template v-else-if="column.key === 'action'">
          <a-button type="link" @click="openEdit(record)">编辑</a-button>
          <a-button type="link" @click="toggle(record)">{{ record.status === 1 ? '停用' : '启用' }}</a-button>
          <a-button type="link" danger @click="remove(record)">删除</a-button>
        </template>
      </template>
    </a-table>

    <a-drawer v-model:open="drawerOpen" :title="form.id ? '编辑模板' : '新建模板'" width="920" @close="drawerOpen = false">
      <a-form layout="vertical">
        <a-row :gutter="12">
          <a-col :span="8">
            <a-form-item label="行业">
              <a-select v-model:value="form.industry" placeholder="请选择行业" :options="industryOptions" show-search option-filter-prop="label" />
            </a-form-item>
          </a-col>
          <a-col :span="8"><a-form-item label="模板名称"><a-input v-model:value="form.name" /></a-form-item></a-col>
          <a-col :span="8"><a-form-item label="排序"><a-input-number v-model:value="form.sortNum" :min="0" style="width: 100%" /></a-form-item></a-col>
        </a-row>
        <a-row :gutter="12">
          <a-col :span="12"><a-form-item label="文章标题"><a-input v-model:value="form.title" :maxlength="64" /></a-form-item></a-col>
          <a-col :span="12"><a-form-item label="摘要"><a-input v-model:value="form.digest" :maxlength="120" /></a-form-item></a-col>
        </a-row>
        <a-form-item label="正文">
          <div class="edit-grid">
            <MdEditor v-model="form.contentMd" language="zh-CN" :preview="false" :toolbars="toolbars" style="height: 420px" />
            <div class="phone" v-html="previewHtml"></div>
          </div>
        </a-form-item>
        <a-space>
          <a-button type="primary" :loading="saving" @click="save">保存</a-button>
          <a-button @click="drawerOpen = false">取消</a-button>
        </a-space>
      </a-form>
    </a-drawer>

    <a-modal
      v-model:open="industryOpen"
      title="维护行业"
      :footer="null"
      width="100%"
      wrap-class-name="wx-industry-fullscreen"
      :style="{ top: 0, maxWidth: '100%', paddingBottom: 0, margin: 0 }"
      destroy-on-close
    >
      <div class="industry-panel">
        <div class="query-bar">
          <a-input v-model:value="industryQuery" allow-clear placeholder="行业名称" style="width: 240px" @press-enter="searchIndustry" />
          <a-button type="primary" @click="searchIndustry">查询</a-button>
          <a-button @click="resetIndustryQuery">重置</a-button>
          <a-button type="primary" @click="openIndustryForm()">新增</a-button>
        </div>
        <a-table
          :data-source="filteredIndustries"
          :columns="industryColumns"
          row-key="id"
          :pagination="industryPagination"
        >
          <template #bodyCell="{ column, record }">
            <template v-if="column.key === 'action'">
              <a-button type="link" @click="openIndustryForm(record)">编辑</a-button>
              <a-button type="link" danger @click="removeIndustry(record)">删除</a-button>
            </template>
          </template>
        </a-table>
      </div>
    </a-modal>

    <a-modal
      v-model:open="industryFormOpen"
      :title="industryForm.id ? '编辑行业' : '新增行业'"
      ok-text="保存"
      cancel-text="取消"
      :confirm-loading="industrySaving"
      @ok="saveIndustry"
    >
      <a-form layout="vertical" style="margin-top: 8px">
        <a-form-item label="行业名称" required>
          <a-input v-model:value="industryForm.name" placeholder="请输入行业名称" :maxlength="32" />
        </a-form-item>
        <a-form-item label="排序">
          <a-input-number v-model:value="industryForm.sortNum" :min="0" style="width: 100%" />
        </a-form-item>
      </a-form>
    </a-modal>
  </a-card>
</template>
<script lang="ts" name="weixin-template" setup>
  import { computed, onMounted, reactive, ref } from 'vue';
  import { Modal } from 'ant-design-vue';
  import { MdEditor } from 'md-editor-v3';
  import 'md-editor-v3/lib/style.css';
  import { useMessage } from '/@/hooks/web/useMessage';
  import { defHttp } from '/@/utils/http/axios';
  import { toWechatHtml } from '../utils/wechatHtml.js';
  import { ARTICLE_TEMPLATES } from '../utils/templates.js';

  const { createMessage } = useMessage();
  const records = ref<any[]>([]);
  const industries = ref<any[]>([]);
  const selectedRowKeys = ref<string[]>([]);
  const loading = ref(false);
  const saving = ref(false);
  const importing = ref(false);
  const drawerOpen = ref(false);
  const industryOpen = ref(false);
  const industryFormOpen = ref(false);
  const industrySaving = ref(false);
  const industryQuery = ref('');
  const industryApplied = ref('');
  const query = reactive({ industry: '', name: '', title: '' });
  const industryForm = reactive<any>({ id: '', name: '', sortNum: 0 });
  const industryOptions = computed(() => industries.value.map((item) => ({ label: item.name, value: item.name })));
  const filteredIndustries = computed(() => {
    const key = industryApplied.value.trim();
    if (!key) return industries.value;
    return industries.value.filter((item) => String(item.name || '').includes(key));
  });
  const industryPagination = {
    pageSize: 10,
    showSizeChanger: true,
    showTotal: (total: number) => `共 ${total} 条`,
  };
  const form = reactive<any>({
    id: '',
    industry: '通用',
    name: '',
    title: '',
    digest: '',
    contentMd: '',
    sortNum: 0,
    status: 1,
  });
  const previewHtml = computed(() => toWechatHtml(form.contentMd) || '<p style="color:#8c8378">预览</p>');
  const toolbars = ['bold', 'underline', 'italic', '-', 'title', 'quote', 'unorderedList', 'orderedList', '-', 'code', 'link', 'table', '-', 'revoke', 'next'];
  const columns = [
    { title: '行业', dataIndex: 'industry', key: 'industry', width: 120 },
    { title: '名称', dataIndex: 'name', key: 'name', width: 140 },
    { title: '标题', dataIndex: 'title', key: 'title' },
    { title: '排序', dataIndex: 'sortNum', key: 'sortNum', width: 80 },
    { title: '状态', key: 'status', width: 90 },
    { title: '操作', key: 'action', width: 200 },
  ];
  const industryColumns = [
    { title: '行业名称', dataIndex: 'name', key: 'name' },
    { title: '排序', dataIndex: 'sortNum', key: 'sortNum', width: 120 },
    { title: '操作', key: 'action', width: 160 },
  ];

  function onSelectChange(keys: string[]) {
    selectedRowKeys.value = keys;
  }

  async function loadIndustries() {
    industries.value = (await defHttp.get({ url: '/weixin/industry/list' })) || [];
  }

  async function load() {
    loading.value = true;
    try {
      records.value = (await defHttp.get({ url: '/weixin/template/list', params: { ...query } })) || [];
      selectedRowKeys.value = [];
    } finally {
      loading.value = false;
    }
  }

  function resetQuery() {
    query.industry = '';
    query.name = '';
    query.title = '';
    load();
  }

  function openCreate() {
    Object.assign(form, {
      id: '',
      industry: industries.value[0]?.name || undefined,
      name: '',
      title: '',
      digest: '',
      contentMd: '# 标题\n\n在这里排版。\n',
      sortNum: 0,
      status: 1,
    });
    drawerOpen.value = true;
  }

  function openEdit(row: any) {
    Object.assign(form, row);
    drawerOpen.value = true;
  }

  async function save() {
    saving.value = true;
    try {
      await defHttp.post({ url: '/weixin/template/save', data: { ...form } });
      createMessage.success('已保存');
      drawerOpen.value = false;
      await load();
    } finally {
      saving.value = false;
    }
  }

  async function toggle(row: any) {
    await defHttp.post({ url: '/weixin/template/save', data: { ...row, status: row.status === 1 ? 0 : 1 } });
    await load();
  }

  function removeBatch() {
    Modal.confirm({
      title: `删除选中的 ${selectedRowKeys.value.length} 个模板？`,
      okText: '删除',
      okType: 'danger',
      cancelText: '取消',
      onOk: async () => {
        await defHttp.post({ url: '/weixin/template/deleteBatch', data: selectedRowKeys.value });
        createMessage.success('已删除');
        await load();
      },
    });
  }

  function openIndustry() {
    industryQuery.value = '';
    industryApplied.value = '';
    industryOpen.value = true;
  }

  function searchIndustry() {
    industryApplied.value = industryQuery.value;
  }

  function resetIndustryQuery() {
    industryQuery.value = '';
    industryApplied.value = '';
  }

  function openIndustryForm(row?: any) {
    industryForm.id = row?.id || '';
    industryForm.name = row?.name || '';
    industryForm.sortNum = row?.sortNum || 0;
    industryFormOpen.value = true;
  }

  async function saveIndustry() {
    if (!String(industryForm.name || '').trim()) {
      createMessage.warning('请填写行业名称');
      return Promise.reject();
    }
    industrySaving.value = true;
    try {
      await defHttp.post({ url: '/weixin/industry/save', data: { ...industryForm } });
      createMessage.success('行业已保存');
      industryFormOpen.value = false;
      await loadIndustries();
    } finally {
      industrySaving.value = false;
    }
  }

  function removeIndustry(row: any) {
    Modal.confirm({
      title: `删除行业「${row.name}」？`,
      okText: '删除',
      okType: 'danger',
      cancelText: '取消',
      onOk: async () => {
        await defHttp.delete({ url: `/weixin/industry/${row.id}` });
        createMessage.success('已删除');
        await loadIndustries();
      },
    });
  }

  function remove(row: any) {
    Modal.confirm({
      title: `删除模板「${row.name}」？`,
      okText: '删除',
      okType: 'danger',
      cancelText: '取消',
      onOk: async () => {
        await defHttp.delete({ url: `/weixin/template/${row.id}` });
        createMessage.success('已删除');
        await load();
      },
    });
  }

  async function importBuiltin() {
    importing.value = true;
    try {
      const added = await defHttp.post({
        url: '/weixin/template/import',
        data: ARTICLE_TEMPLATES.map((item, index) => ({
          industry: item.industry,
          name: item.name,
          title: item.title,
          digest: item.digest,
          contentMd: item.content,
          sortNum: (index + 1) * 10,
          status: 1,
        })),
      });
      createMessage.success(added ? `已导入 ${added} 个模板` : '内置模板都已在库中');
      await loadIndustries();
      await load();
    } finally {
      importing.value = false;
    }
  }

  onMounted(async () => {
    await loadIndustries();
    await load();
  });
</script>
<style scoped>
  .query-bar,
  .toolbar { display: flex; gap: 12px; align-items: center; flex-wrap: wrap; margin-bottom: 12px; }
  .query-bar { padding: 12px 16px; background: #fafafa; border: 1px solid #f0f0f0; border-radius: 8px; }
  .hint { color: #8c8378; font-size: 13px; }
  .edit-grid { display: grid; grid-template-columns: 1.4fr 320px; gap: 12px; align-items: start; }
  .phone { min-height: 420px; padding: 12px; background: #fff; border: 1px solid #efe8dc; border-radius: 16px; }
  .industry-panel {
    width: 100%;
    max-width: 960px;
    margin: 0 auto;
  }
</style>
<style>
  .wx-industry-fullscreen .ant-modal {
    max-width: 100%;
    top: 0;
    padding-bottom: 0;
    margin: 0;
  }
  .wx-industry-fullscreen .ant-modal-content {
    display: flex;
    flex-direction: column;
    height: 100vh;
    border-radius: 0;
  }
  .wx-industry-fullscreen .ant-modal-header {
    padding: 20px 40px 16px;
  }
  .wx-industry-fullscreen .ant-modal-close {
    top: 20px;
    inset-inline-end: 28px;
  }
  .wx-industry-fullscreen .ant-modal-body {
    flex: 1;
    overflow: auto;
    padding: 8px 40px 32px;
  }
</style>

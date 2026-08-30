<template>
  <BasicModal v-bind="$attrs" @register="registerModal" :title="getTitle" @ok="handleSubmit" :width="960" :defaultFullscreen="false">
    <BasicForm @register="registerForm" />
    <div class="oj-lang-box">
      <div class="oj-lang-head">
        <div>
          <div class="oj-lang-title">多语言起始代码</div>
          <div class="oj-lang-hint">和力扣一样：编程题配 C++ / Java / Python3 等，SQL 题配 MySQL / PostgreSQL / Pandas。App 只展示这里启用的语言。</div>
        </div>
        <a-select
          v-model:value="addLang"
          :options="availableLangOptions"
          placeholder="添加语言"
          style="width: 200px"
          :disabled="availableLangOptions.length === 0"
          @change="onAddLang"
        />
      </div>
      <a-empty v-if="templates.length === 0" description="请先添加至少一种语言" />
      <a-tabs v-else v-model:activeKey="activeLang" type="editable-card" hide-add @edit="onEditTab">
        <a-tab-pane v-for="item in templates" :key="item.lang" :tab="tabTitle(item)" :closable="templates.length > 1">
          <div class="oj-lang-tools">
            <a-checkbox :checked="item.isDefault === 1" @change="() => setDefault(item.lang)">设为 App 默认语言</a-checkbox>
          </div>
          <a-textarea v-model:value="item.starterCode" :rows="12" class="oj-lang-code" :placeholder="`请填写 ${langLabel(item.lang)} 起始代码`" />
        </a-tab-pane>
      </a-tabs>
    </div>
  </BasicModal>
</template>
<script lang="ts" setup>
  import { ref, computed, unref } from 'vue';
  import { BasicModal, useModalInner } from '/@/components/Modal';
  import { BasicForm, useForm } from '/@/components/Form/index';
  import { formSchema } from './ojProblem.data';
  import { parseJsonList, toJsonList } from '../question/question.data';
  import { saveOrUpdate, queryById } from './ojProblem.api';
  import { defaultStarter, defaultTemplates, langLabel, langsByType, OjTemplateFormItem } from './ojLang';
  import { message } from 'ant-design-vue';

  const emit = defineEmits(['success', 'register']);
  const isUpdate = ref(true);
  const templates = ref<OjTemplateFormItem[]>([]);
  const activeLang = ref('');
  const addLang = ref<string | undefined>(undefined);

  const [registerForm, { resetFields, setFieldsValue, validate, getFieldsValue }] = useForm({
    schemas: formSchema,
    showActionButtonGroup: false,
    labelWidth: 110,
  });
  const [registerModal, { setModalProps, closeModal }] = useModalInner(async (data) => {
    await resetFields();
    setModalProps({ confirmLoading: false });
    isUpdate.value = !!data?.isUpdate;
    addLang.value = undefined;
    if (unref(isUpdate)) {
      const record = await queryById({ id: data.record.id });
      await setFieldsValue({
        ...record,
        tags: parseJsonList(record.tags),
      });
      templates.value = (record.templates || []).map((row) => ({
        id: row.id,
        lang: row.lang,
        starterCode: row.starterCode || '',
        isDefault: row.isDefault === 1 ? 1 : 0,
      }));
      if (templates.value.length === 0) {
        templates.value = defaultTemplates(record.problemType || 'coding');
      }
    } else {
      templates.value = defaultTemplates('coding');
    }
    ensureDefault();
    activeLang.value = templates.value[0]?.lang || '';
  });
  const getTitle = computed(() => (!unref(isUpdate) ? '新增编程题目' : '编辑编程题目'));
  const availableLangOptions = computed(() => {
    const type = getFieldsValue()?.problemType || 'coding';
    const used = new Set(templates.value.map((item) => item.lang));
    return langsByType(type).filter((item) => !used.has(item.value));
  });

  function tabTitle(item: OjTemplateFormItem) {
    return item.isDefault === 1 ? `${langLabel(item.lang)} · 默认` : langLabel(item.lang);
  }

  function onAddLang(lang: string) {
    if (!lang || templates.value.some((item) => item.lang === lang)) {
      addLang.value = undefined;
      return;
    }
    templates.value.push({
      lang,
      starterCode: defaultStarter(lang),
      isDefault: templates.value.length === 0 ? 1 : 0,
    });
    ensureDefault();
    activeLang.value = lang;
    addLang.value = undefined;
  }

  function onEditTab(targetKey: string | number, action: string) {
    if (action !== 'remove') {
      return;
    }
    const lang = String(targetKey);
    templates.value = templates.value.filter((item) => item.lang !== lang);
    ensureDefault();
    if (activeLang.value === lang) {
      activeLang.value = templates.value[0]?.lang || '';
    }
  }

  function setDefault(lang: string) {
    templates.value = templates.value.map((item) => ({
      ...item,
      isDefault: item.lang === lang ? 1 : 0,
    }));
  }

  function ensureDefault() {
    if (templates.value.length === 0) {
      return;
    }
    if (!templates.value.some((item) => item.isDefault === 1)) {
      templates.value[0].isDefault = 1;
    }
  }

  async function handleSubmit() {
    try {
      const values = await validate();
      if (templates.value.length === 0) {
        message.warning('请至少添加一种语言模板');
        return;
      }
      setModalProps({ confirmLoading: true });
      await saveOrUpdate(
        {
          ...values,
          tags: toJsonList(values.tags),
          templates: templates.value,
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
<style scoped>
  .oj-lang-box {
    margin-top: 8px;
    padding: 12px 16px 4px;
    background: #fafafa;
    border: 1px solid #f0f0f0;
    border-radius: 8px;
  }
  .oj-lang-head {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
    margin-bottom: 12px;
  }
  .oj-lang-title {
    font-weight: 600;
    color: #1f2937;
  }
  .oj-lang-hint {
    margin-top: 4px;
    font-size: 12px;
    color: #6b7280;
    line-height: 1.5;
    max-width: 620px;
  }
  .oj-lang-tools {
    margin-bottom: 8px;
  }
  .oj-lang-code {
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    font-size: 13px;
  }
</style>

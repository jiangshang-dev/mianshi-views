<template>
  <div class="wx-editor">
    <a-card title="文章">
      <a-form layout="vertical">
        <a-form-item label="标题"><a-input v-model:value="form.title" :maxlength="64" /></a-form-item>
        <a-row :gutter="12">
          <a-col :span="12"><a-form-item label="作者"><a-input v-model:value="form.author" :maxlength="16" /></a-form-item></a-col>
          <a-col :span="12"><a-form-item label="摘要"><a-input v-model:value="form.digest" :maxlength="120" /></a-form-item></a-col>
        </a-row>
        <a-form-item label="封面">
          <input type="file" accept="image/*" @change="onCover" />
          <img v-if="coverUrl" :src="coverUrl" alt="" class="cover" />
          <p v-if="fromHistory" class="hint">从记录载入后需重新选择封面再提交。</p>
        </a-form-item>
        <a-form-item label="正文">
          <p class="hint">
            可先点「模板」选行业排版一键套用，再用「样式」微调卡片。图片请用编辑器图片按钮上传。
          </p>
          <MdEditor
            ref="editorRef"
            v-model="form.content"
            language="zh-CN"
            :preview="false"
            :toolbars="toolbars"
            :on-upload-img="onUploadImg"
            style="height: 820px"
          >
            <template #defToolbars>
              <NormalToolbar title="模板" @onClick="openTemplates">
                <template #trigger><span class="style-trigger">模板</span></template>
              </NormalToolbar>
              <DropdownToolbar title="样式" :visible="styleOpen" @onChange="(v) => (styleOpen = v)">
                <template #trigger><span class="style-trigger">样式</span></template>
                <template #overlay>
                  <div class="style-menu">
                    <button type="button" class="style-item accent" @click="insertApple">苹果代码框</button>
                    <button v-for="item in CARD_STYLES" :key="item.id" type="button" class="style-item" @click="insertCard(item.id)">
                      {{ item.name }}
                    </button>
                  </div>
                </template>
              </DropdownToolbar>
            </template>
          </MdEditor>
        </a-form-item>
        <a-space>
          <a-button :loading="stashing" @click="stash">暂存</a-button>
          <a-button type="primary" :loading="publishing" @click="publish">提交到草稿箱</a-button>
        </a-space>
        <p class="hint">暂存只保存在本系统，不会写入公众号草稿箱。封面可以等提交时再选。</p>
      </a-form>
    </a-card>
    <a-card title="公众号效果">
      <div class="phone" v-html="previewHtml"></div>
    </a-card>

    <a-modal v-model:open="templateOpen" title="引用模板" width="820px" :footer="null">
      <a-empty v-if="!customTemplates.length" description="当前租户还没有启用的模板">
        <a-button type="primary" @click="goTemplateLib">去模板库维护</a-button>
      </a-empty>
      <template v-else>
        <a-tabs v-model:activeKey="industryKey">
          <a-tab-pane key="all" tab="全部" />
          <a-tab-pane v-for="name in industries" :key="name" :tab="name" />
        </a-tabs>
        <div class="tpl-grid">
          <button v-for="item in filteredTemplates" :key="item.id" type="button" class="tpl-card" @click="applyTemplate(item)">
            <div class="tpl-industry">{{ item.industry }}</div>
            <div class="tpl-name">{{ item.name }}</div>
            <div class="tpl-digest">{{ item.digest }}</div>
          </button>
        </div>
      </template>
    </a-modal>
  </div>
</template>
<script lang="ts" name="weixin-editor" setup>
  import { computed, onMounted, reactive, ref, watch } from 'vue';
  import { useRoute, useRouter } from 'vue-router';
  import { Modal } from 'ant-design-vue';
  import { DropdownToolbar, MdEditor, NormalToolbar } from 'md-editor-v3';
  import 'md-editor-v3/lib/style.css';
  import { useMessage } from '/@/hooks/web/useMessage';
  import { defHttp } from '/@/utils/http/axios';
  import { toWechatHtml } from '../utils/wechatHtml.js';
  import { CARD_STYLES, buildAppleCodeSnippet, buildCardSnippet } from '../utils/wxStyles.js';

  const route = useRoute();
  const router = useRouter();
  const { createMessage } = useMessage();
  const editorRef = ref<any>(null);
  const styleOpen = ref(false);
  const templateOpen = ref(false);
  const industryKey = ref('all');
  const fromHistory = ref(false);
  const coverFile = ref<File | null>(null);
  const coverUrl = ref('');
  const publishing = ref(false);
  const stashing = ref(false);
  const articleId = ref('');
  const form = reactive({
    title: '新品发布',
    author: '',
    digest: '',
    content: `# 新品发布\n\n把这段文字换成产品介绍。也可点工具栏「模板」一键套用行业排版。\n`,
  });
  const previewHtml = computed(() => toWechatHtml(form.content) || '<p style="color:#8c8378">正文会显示在这里</p>');
  const customTemplates = ref<any[]>([]);
  const industries = computed(() => [...new Set(customTemplates.value.map((item) => item.industry).filter(Boolean))]);
  const filteredTemplates = computed(() =>
    industryKey.value === 'all'
      ? customTemplates.value
      : customTemplates.value.filter((item) => item.industry === industryKey.value),
  );
  const toolbars = [
    'bold', 'underline', 'italic', 'strikeThrough', '-',
    'title', 'quote', 'unorderedList', 'orderedList', '-',
    'codeRow', 'code', 'link', 'image', 'table', '-',
    0, 1, '-',
    'revoke', 'next',
  ];

  function onCover(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0] || null;
    coverFile.value = file;
    coverUrl.value = file ? URL.createObjectURL(file) : '';
  }

  async function onUploadImg(files: File[], callback: (urls: string[]) => void) {
    const urls: string[] = [];
    for (const file of files) {
      const body: any = await defHttp.uploadFile(
        { url: '/weixin/article/image' },
        { file, name: 'file' },
        { isReturnResponse: true },
      );
      if (body?.code !== 200) {
        throw new Error(body?.message || '图片上传失败');
      }
      urls.push(body.result.url);
    }
    callback(urls);
    createMessage.success('图片已上传到微信');
  }

  function insertCard(styleId: string) {
    styleOpen.value = false;
    editorRef.value?.insert((selected: string) => ({
      targetValue: buildCardSnippet(styleId, selected),
      select: true,
      deviationStart: 0,
      deviationEnd: 0,
    }));
  }

  function insertApple() {
    styleOpen.value = false;
    editorRef.value?.insert((selected: string) => ({
      targetValue: buildAppleCodeSnippet(selected),
      select: true,
      deviationStart: 0,
      deviationEnd: 0,
    }));
  }

  async function openTemplates() {
    industryKey.value = 'all';
    customTemplates.value = (await defHttp.get({ url: '/weixin/template/enabled' })) || [];
    templateOpen.value = true;
  }

  function goTemplateLib() {
    templateOpen.value = false;
    router.push('/weixin/template');
  }

  function doApply(item: any) {
    form.title = item.title || '';
    form.digest = item.digest || '';
    form.content = item.contentMd || item.content || '';
    templateOpen.value = false;
    createMessage.success(`已引用「${item.industry} · ${item.name}」`);
  }

  function applyTemplate(item: any) {
    const hasContent = (form.content || '').trim().length > 30;
    if (!hasContent) {
      doApply(item);
      return;
    }
    Modal.confirm({
      title: '套用模板会覆盖当前标题、摘要和正文',
      content: `确认使用「${item.industry} · ${item.name}」？`,
      okText: '套用',
      cancelText: '取消',
      onOk: () => doApply(item),
    });
  }

  async function stash() {
    stashing.value = true;
    try {
      const saved = await defHttp.post({
        url: '/weixin/article/stash',
        data: {
          id: articleId.value || undefined,
          title: form.title,
          author: form.author,
          digest: form.digest,
          content: toWechatHtml(form.content),
          contentMd: form.content,
        },
      });
      articleId.value = saved?.id || articleId.value;
      createMessage.success('已暂存，未提交到公众号');
    } finally {
      stashing.value = false;
    }
  }

  async function publish() {
    if (!coverFile.value) {
      createMessage.warning('请先选择封面');
      return;
    }
    publishing.value = true;
    try {
      const body: any = await defHttp.uploadFile(
        { url: '/weixin/article/draft' },
        {
          file: coverFile.value,
          name: 'cover',
          data: {
            articleId: articleId.value,
            title: form.title,
            author: form.author,
            digest: form.digest,
            content: toWechatHtml(form.content),
            contentMd: form.content,
          },
        },
        { isReturnResponse: true },
      );
      if (body?.code !== 200) {
        throw new Error(body?.message || '提交失败');
      }
      createMessage.success(body.result?.syncMessage || '已写入草稿箱');
      articleId.value = body.result?.id || '';
      fromHistory.value = false;
    } finally {
      publishing.value = false;
    }
  }

  async function loadFromHistory(id: string) {
    const article = await defHttp.get({ url: `/weixin/article/${id}` });
    form.title = article.title || '';
    form.author = article.author || '';
    form.digest = article.digest || '';
    form.content = article.contentMd || '';
    articleId.value = article.status === 1 ? '' : article.id || '';
    coverFile.value = null;
    coverUrl.value = '';
    fromHistory.value = true;
    if (!article.contentMd) {
      createMessage.warning('该记录没有 Markdown 原文');
    } else if (article.status === 0) {
      createMessage.success('已载入暂存，可继续改，提交前再选封面');
    } else {
      createMessage.success('已载入历史正文，请重新选择封面后提交');
    }
  }

  watch(() => route.query.id, (id) => {
    if (id) loadFromHistory(String(id));
  });

  onMounted(() => {
    if (route.query.id) loadFromHistory(String(route.query.id));
  });
</script>
<style scoped>
  .wx-editor { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 16px; align-items: start; }
  .cover { display: block; width: 160px; height: 90px; object-fit: cover; margin-top: 8px; border-radius: 8px; }
  .hint { margin-bottom: 8px; color: #6f675e; font-size: 13px; }
  .phone { width: 320px; max-width: 100%; min-height: 420px; margin: 0 auto; padding: 16px; background: #fff; border: 1px solid #efe8dc; border-radius: 24px; }
  .style-trigger { font-size: 13px; padding: 0 4px; }
  .style-menu { min-width: 140px; max-height: 320px; overflow: auto; padding: 6px; background: #fff; border: 1px solid #eee; border-radius: 8px; }
  .style-item { display: block; width: 100%; text-align: left; border: 0; background: transparent; padding: 8px 10px; border-radius: 6px; cursor: pointer; }
  .style-item:hover { background: #f5f8ff; color: #1677ff; }
  .style-item.accent { font-weight: 600; color: #1677ff; border-bottom: 1px solid #f0f0f0; margin-bottom: 4px; }
  .tpl-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; max-height: 460px; overflow: auto; padding-bottom: 8px; }
  .tpl-card { text-align: left; border: 1px solid #efe8dc; background: #fffdf9; border-radius: 10px; padding: 12px; cursor: pointer; }
  .tpl-card:hover { border-color: #1677ff; box-shadow: 0 4px 14px rgba(22, 119, 255, 0.12); }
  .tpl-industry { color: #1677ff; font-size: 12px; margin-bottom: 4px; }
  .tpl-name { font-weight: 600; color: #1f1f1f; margin-bottom: 6px; }
  .tpl-digest { color: #8c8378; font-size: 12px; line-height: 1.5; }
  @media (max-width: 960px) {
    .wx-editor { grid-template-columns: 1fr; }
    .tpl-grid { grid-template-columns: 1fr; }
  }
</style>

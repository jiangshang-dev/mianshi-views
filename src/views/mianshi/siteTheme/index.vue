<template>
  <div>
    <a-card title="特殊日子灰色主题" :bordered="false">
      <a-form :label-col="{ span: 5 }" :wrapper-col="{ span: 14 }">
        <a-form-item label="开启灰色主题">
          <a-switch v-model:checked="form.grayEnabled" checked-children="开启" un-checked-children="关闭" />
          <div class="tip">开启后 PC 网站整站变为灰度，适合公祭日、纪念日等特殊日子。</div>
        </a-form-item>
        <a-form-item label="生效开始时间">
          <a-date-picker
            show-time
            allow-clear
            style="width: 240px"
            :value="grayStartValue"
            placeholder="为空表示立即生效"
            @change="onGrayStartChange"
          />
        </a-form-item>
        <a-form-item label="生效结束时间">
          <a-date-picker
            show-time
            allow-clear
            style="width: 240px"
            :value="grayEndValue"
            placeholder="为空表示一直生效"
            @change="onGrayEndChange"
          />
        </a-form-item>
        <a-form-item label="主题说明">
          <a-input v-model:value="form.grayLabel" :maxlength="200" placeholder="如：国家公祭日，铭记历史" />
          <div class="tip">仅后台备注，可展示在 PC 站点提示中。</div>
        </a-form-item>
      </a-form>
    </a-card>

    <a-card title="背景音乐" :bordered="false" style="margin-top: 12px">
      <a-form :label-col="{ span: 5 }" :wrapper-col="{ span: 14 }">
        <a-form-item label="开启背景音乐">
          <a-switch v-model:checked="form.musicEnabled" checked-children="开启" un-checked-children="关闭" />
        </a-form-item>
        <a-form-item label="音乐文件">
          <JUpload
            v-model:value="form.musicUrl"
            :fileType="uploadFile"
            :maxCount="1"
            bizPath="mianshi/site/music"
            text="上传音乐"
          />
          <div class="tip">支持 mp3 / m4a 等浏览器可播放格式，建议 10MB 以内。</div>
        </a-form-item>
        <a-form-item label="音乐标题">
          <a-input v-model:value="form.musicTitle" :maxlength="100" placeholder="如：夜曲" />
        </a-form-item>
        <a-form-item label="歌手">
          <a-input v-model:value="form.musicArtist" :maxlength="100" placeholder="如：周杰伦" />
        </a-form-item>
        <a-form-item label="封面图片">
          <JUpload
            v-model:value="form.musicCover"
            :fileType="uploadImage"
            :maxCount="1"
            bizPath="mianshi/site/music"
            text="上传封面"
          />
        </a-form-item>
        <a-form-item label="显示播放器">
          <a-switch v-model:checked="form.musicShowPlayer" checked-children="显示" un-checked-children="隐藏" />
          <div class="tip">
            隐藏后 PC 网站不显示播放器悬浮球与播放面板；此时若开启自动播放仍会尝试播放。
          </div>
        </a-form-item>
        <a-form-item label="自动播放">
          <a-switch v-model:checked="form.musicAutoplay" checked-children="自动" un-checked-children="手动" />
          <div class="tip">
            浏览器会拦截有声音的自动播放，若被拦截，会在用户首次点击页面后自动开始播放；选择手动则需点击播放器。
          </div>
        </a-form-item>
        <a-form-item label="循环播放">
          <a-switch v-model:checked="form.musicLoop" checked-children="循环" un-checked-children="单次" />
        </a-form-item>
        <a-form-item :wrapper-col="{ offset: 5 }">
          <a-button type="primary" :loading="saving" @click="save">保存配置</a-button>
        </a-form-item>
      </a-form>
    </a-card>
  </div>
</template>

<script lang="ts" name="mianshi-siteTheme" setup>
  import { computed, onMounted, reactive, ref } from 'vue';
  import dayjs, { type Dayjs } from 'dayjs';
  import { useMessage } from '/@/hooks/web/useMessage';
  import { defHttp } from '/@/utils/http/axios';
  import JUpload from '/@/components/Form/src/jeecg/components/JUpload/JUpload.vue';
  import { UploadTypeEnum } from '/@/components/Form/src/jeecg/components/JUpload';

  const { createMessage } = useMessage();
  const saving = ref(false);
  const uploadFile = UploadTypeEnum.file;
  const uploadImage = UploadTypeEnum.image;

  const form = reactive({
    grayEnabled: false,
    grayStart: '',
    grayEnd: '',
    grayLabel: '',
    musicEnabled: false,
    musicUrl: '',
    musicTitle: '',
    musicArtist: '',
    musicCover: '',
    musicShowPlayer: true,
    musicAutoplay: false,
    musicLoop: true,
  });

  const grayStartValue = computed(() => (form.grayStart ? dayjs(form.grayStart) : undefined));
  const grayEndValue = computed(() => (form.grayEnd ? dayjs(form.grayEnd) : undefined));

  function onGrayStartChange(value: Dayjs | null) {
    form.grayStart = value ? value.format('YYYY-MM-DD HH:mm:ss') : '';
  }

  function onGrayEndChange(value: Dayjs | null) {
    form.grayEnd = value ? value.format('YYYY-MM-DD HH:mm:ss') : '';
  }

  async function load() {
    const data = await defHttp.get({ url: '/mianshi/siteTheme' });
    form.grayEnabled = !!data?.grayEnabled;
    form.grayStart = data?.grayStart || '';
    form.grayEnd = data?.grayEnd || '';
    form.grayLabel = data?.grayLabel || '';
    form.musicEnabled = !!data?.musicEnabled;
    form.musicUrl = data?.musicUrl || '';
    form.musicTitle = data?.musicTitle || '';
    form.musicArtist = data?.musicArtist || '';
    form.musicCover = data?.musicCover || '';
    form.musicShowPlayer = data?.musicShowPlayer !== false;
    form.musicAutoplay = !!data?.musicAutoplay;
    form.musicLoop = data?.musicLoop !== false;
  }

  async function save() {
    saving.value = true;
    try {
      await defHttp.post({ url: '/mianshi/siteTheme', data: { ...form } });
      createMessage.success('站点主题配置已保存');
    } finally {
      saving.value = false;
    }
  }

  onMounted(load);
</script>

<style scoped>
.tip {
  margin-top: 6px;
  color: #999;
  font-size: 12px;
  line-height: 1.6;
}
</style>

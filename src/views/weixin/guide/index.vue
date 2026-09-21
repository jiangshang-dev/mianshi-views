<template>
  <a-card title="使用说明">
    <a-typography>
      <a-typography-title :level="4">租户配置</a-typography-title>
      <a-typography-paragraph>
        切换左上角租户后，在「公众号配置」填写该租户自己的 AppID 和 AppSecret。页面只显示本租户已保存的配置，看不到其他租户的密钥。没填就不能代发草稿。AppSecret 会明文显示并在打开页面时回填。
      </a-typography-paragraph>
      <a-typography-title :level="4">写草稿</a-typography-title>
      <a-typography-paragraph>
        用 Markdown 工具栏排版，不必写 HTML。右侧是转成微信内联样式后的预览。
        还没改完可以点「暂存」，只保存在本系统，不会进入公众号草稿箱。改完再选封面，点「提交到草稿箱」。
        工具栏「模板」可选各行业成稿排版一键套用；「样式」可继续插入卡片和苹果三色点代码框。
      </a-typography-paragraph>
      <a-typography-title :level="4">模板库</a-typography-title>
      <a-typography-paragraph>
        运营在「模板库」维护本租户的精美模板，可新建、编辑、停用，也可以一次导入内置行业模板再改文案。
        启用后，写草稿点「模板」即可引用，会带入标题、摘要和正文。
      </a-typography-paragraph>
      <a-typography-title :level="4">图片与封面</a-typography-title>
      <a-typography-paragraph>正文图片必须用编辑器图片按钮上传到微信。封面单独选择，提交草稿箱必填。</a-typography-paragraph>
      <a-typography-title :level="4">发送记录</a-typography-title>
      <a-typography-paragraph>只看当前租户提交过的文章。有 Markdown 原文的可以载入再编辑，封面需要重新选择。</a-typography-paragraph>
    </a-typography>
  </a-card>
</template>
<script lang="ts" name="weixin-guide" setup></script>

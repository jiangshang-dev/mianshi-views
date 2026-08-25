<template>
  <div class="fondia-login-brand">
    <div class="brand-bg" aria-hidden="true"></div>
    <div class="brand-content">
      <div class="brand-logo">
        <span class="brand-icon">🍳</span>
        <span class="brand-name">AI智能云文档运营管理</span>
      </div>
      <h2 class="brand-title">{{ t('sys.login.signInTitle') }}</h2>
      <p class="brand-desc">{{ t('sys.login.signInDesc') }}</p>
      <div class="brand-tags">
        <span v-for="tag in tags" :key="tag" class="brand-tag">{{ tag }}</span>
      </div>
      <div class="brand-cards">
        <div class="brand-card">🥗 菜谱管理</div>
        <div class="brand-card card-2">👨‍🍳 用户运营</div>
        <div class="brand-card card-3">💬 在线客服</div>
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
  import { useI18n } from '/@/hooks/web/useI18n';

  const { t } = useI18n();
  const tags = ['精选菜谱', '社区互动', '智能运营'];
</script>
<style lang="less" scoped>
  .fondia-login-brand {
    position: relative;
    width: 100%;
    min-height: 420px;
    color: #333;
    overflow: hidden;
  }

  .brand-bg {
    position: absolute;
    inset: 0;
    background: url('/@/assets/images/fondia-login-bg.png') no-repeat center right / cover;
    z-index: 0;

    &::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(105deg, rgba(255, 255, 255, 0.92) 0%, rgba(255, 255, 255, 0.78) 42%, rgba(255, 255, 255, 0.35) 100%);
    }
  }

  .brand-content {
    position: relative;
    z-index: 1;
    padding: 20px 0;
  }

  .brand-logo {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 28px;
  }

  .brand-icon {
    font-size: 36px;
    line-height: 1;
  }

  .brand-name {
    font-size: 26px;
    font-weight: 700;
    letter-spacing: 2px;
    color: #333;
  }

  .brand-title {
    font-size: 30px;
    font-weight: 700;
    line-height: 1.35;
    margin: 0 0 14px;
    color: #1a1a1a;
  }

  .brand-desc {
    font-size: 14px;
    line-height: 1.75;
    color: #666;
    margin: 0 0 20px;
    max-width: 360px;
  }

  .brand-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 28px;
  }

  .brand-tag {
    padding: 4px 12px;
    border-radius: 20px;
    font-size: 12px;
    color: #ff6a1a;
    background: rgba(255, 106, 26, 0.1);
    border: 1px solid rgba(255, 106, 26, 0.2);
  }

  .brand-cards {
    position: relative;
    min-height: 120px;
  }

  .brand-card {
    position: absolute;
    padding: 10px 16px;
    border-radius: 12px;
    background: rgba(255, 255, 255, 0.95);
    color: #333;
    font-size: 13px;
    font-weight: 500;
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);
    white-space: nowrap;
    border: 1px solid rgba(0, 0, 0, 0.04);
  }

  .card-2 {
    top: 36px;
    left: 80px;
    transform: rotate(2deg);
  }

  .card-3 {
    top: 72px;
    left: 16px;
    transform: rotate(-2deg);
  }
</style>

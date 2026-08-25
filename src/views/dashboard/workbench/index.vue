<template>
  <PageWrapper>
    <template #headerContent>
      <WorkbenchHeader :stats="headerStats" />
    </template>
    <div class="lg:flex">
      <div class="lg:w-7/10 w-full !mr-4 enter-y">
        <TodoCard :loading="loading" :items="workbench?.todos || []" class="enter-y" />
        <DynamicInfo
          :loading="loading"
          :items="workbench?.activities || []"
          class="!my-4 enter-y"
          @refresh="loadData"
        />
      </div>
      <div class="lg:w-3/10 w-full enter-y">
        <QuickNav :loading="loading" class="enter-y" />
        <Card class="!my-4 enter-y" :loading="loading">
          <img class="xl:h-50 h-30 mx-auto" src="../../../assets/svg/illustration.svg" />
        </Card>
        <FondiaTrendChart
          :loading="loading"
          :member-trend="memberTrend"
          :user-trend="userTrend"
          class="enter-y"
        />
      </div>
    </div>
  </PageWrapper>
</template>
<script lang="ts" setup>
  import { computed, onMounted, ref } from 'vue';
  import { Card } from 'ant-design-vue';
  import { PageWrapper } from '/@/components/Page';
  import WorkbenchHeader from './components/WorkbenchHeader.vue';
  import TodoCard from './components/TodoCard.vue';
  import QuickNav from './components/QuickNav.vue';
  import DynamicInfo from './components/DynamicInfo.vue';
  import FondiaTrendChart from './components/FondiaTrendChart.vue';
  import {
    getFdMemberOrderTrend,
    getFdUserTrend,
    getFdWorkbench,
    type FdTrendPoint,
    type FdWorkbench,
  } from '../fondiaDashboard.api';

  const loading = ref(true);
  const workbench = ref<FdWorkbench | null>(null);
  const memberTrend = ref<FdTrendPoint[]>([]);
  const userTrend = ref<FdTrendPoint[]>([]);

  const headerStats = computed(() => ({
    todoTotal: workbench.value?.todoTotal ?? 0,
    moduleCount: workbench.value?.moduleCount ?? 0,
    totalUsers: workbench.value?.totalUsers ?? 0,
  }));

  async function loadData() {
    loading.value = true;
    try {
      const [wb, member, user] = await Promise.all([
        getFdWorkbench(),
        getFdMemberOrderTrend(7),
        getFdUserTrend(7),
      ]);
      workbench.value = wb;
      memberTrend.value = member || [];
      userTrend.value = user || [];
    } finally {
      loading.value = false;
    }
  }

  onMounted(loadData);
</script>

<template>
  <div class="cs-page">
    <div class="left">
      <BasicTable @register="registerTable" @row-click="onRowClick">
        <template #tableTitle>
          <a-space>
            <a-button type="primary" @click="reload">刷新</a-button>
          </a-space>
        </template>
        <template #action="{ record }">
          <TableAction :actions="getActions(record)" />
        </template>
      </BasicTable>
    </div>
    <div class="right" v-if="currentId">
      <div class="head">
        <div>
          <div class="title">{{ current?.userNickname || '用户' }}</div>
          <div class="sub">
            来源 {{ current?.clientSource || '-' }} · 状态 {{ statusText(current?.status) }} ·
            {{ linkText }}
          </div>
          <div class="sub">
            设备 {{ current?.deviceInfo || '-' }} · IP {{ current?.clientIp || '-' }}
          </div>
        </div>
        <a-space>
          <a-button v-if="Number(current?.status) !== 2 && !current?.agentId" type="primary" @click="doClaim">接入</a-button>
          <a-button v-if="Number(current?.status) !== 2" danger @click="doClose">结束</a-button>
        </a-space>
      </div>
      <div class="msgs" ref="msgBox">
        <div v-for="m in messages" :key="m.id" class="msg" :class="m.senderType">
          <div class="meta">{{ m.senderName || m.senderType }} · {{ m.createTime }}</div>
          <div class="bubble">{{ m.content }}</div>
        </div>
      </div>
      <div class="composer">
        <a-textarea v-model:value="draft" :rows="3" placeholder="输入回复内容，Enter 发送（Shift+Enter 换行）" @keydown="onKey" />
        <a-button type="primary" :disabled="!draft.trim() || Number(current?.status) === 2" @click="doSend">发送</a-button>
      </div>
    </div>
    <div class="right empty" v-else>请选择左侧会话</div>
  </div>
</template>

<script lang="ts" name="mianshi-csSession" setup>
  import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue';
  import { BasicTable, TableAction } from '/@/components/Table';
  import { useListPage } from '/@/hooks/system/useListPage';
  import { useUserStore } from '/@/store/modules/user';
  import { useGlobSetting } from '/@/hooks/setting';
  import { claimSession, closeSession, fetchMessages, list, sendMessage } from './csSession.api';
  import { columns, searchFormSchema } from './csSession.data';

  const userStore = useUserStore();
  const glob = useGlobSetting();
  const currentId = ref('');
  const current = ref<Recordable | null>(null);
  const messages = ref<Recordable[]>([]);
  const draft = ref('');
  const msgBox = ref<HTMLElement | null>(null);
  const wsConnected = ref(false);
  const pollOk = ref(false);
  let ws: WebSocket | null = null;
  let pingTimer: number | undefined;
  let reconnectTimer: number | undefined;
  let pollTimer: number | undefined;
  let lastMsgKey = '';
  let lastListReloadAt = 0;

  const linkText = computed(() => {
    if (wsConnected.value) return '实时已连接';
    if (pollOk.value) return '已同步（轮询）';
    return '实时连接中…';
  });

  const { tableContext } = useListPage({
    designScope: 'mianshi-csSession',
    tableProps: {
      title: '在线客服',
      api: list,
      columns,
      formConfig: { schemas: searchFormSchema },
      actionColumn: { width: 140 },
      showIndexColumn: true,
      rowKey: 'id',
    },
  });
  const [registerTable, { reload }] = tableContext;

  function statusText(s?: number) {
    if (Number(s) === 0) return '排队中';
    if (Number(s) === 1) return '进行中';
    if (Number(s) === 2) return '已关闭';
    return '-';
  }

  /** 与 HTTP 同源：domainUrl + apiUrl(/jeecgboot)，避免漏 context-path 导致永远连不上 */
  function agentWsUrl(agentId: string | number) {
    const domain = String(glob.domainUrl || window.location.origin).replace(/\/$/, '');
    const api = String(glob.apiUrl || '').replace(/\/$/, '');
    let httpBase = domain;
    if (/^https?:\/\//i.test(api)) {
      httpBase = api;
    } else if (api && !domain.endsWith(api)) {
      httpBase = `${domain}${api.startsWith('/') ? api : `/${api}`}`;
    }
    const wsBase = httpBase.replace(/^https:/i, 'wss:').replace(/^http:/i, 'ws:');
    return `${wsBase}/csSocket/agent/${agentId}`;
  }

  function msgKey(list: Recordable[]) {
    return `${list.length}|${list.map((m) => m.id).join(',')}`;
  }

  function getActions(record) {
    return [
      { label: '打开', onClick: () => openSession(record) },
      ...(Number(record.status) !== 2 && !record.agentId
        ? [{ label: '接入', onClick: () => claimAndOpen(record) }]
        : []),
    ];
  }

  async function onRowClick(record) {
    await openSession(record);
  }

  async function openSession(record) {
    currentId.value = record.id;
    current.value = { ...record };
    const listMsg = (await fetchMessages(record.id)) || [];
    messages.value = listMsg;
    lastMsgKey = msgKey(listMsg);
    await scrollBottom();
  }

  async function claimAndOpen(record) {
    const s = await claimSession(record.id);
    current.value = s;
    currentId.value = s.id;
    await reload();
    const listMsg = (await fetchMessages(s.id)) || [];
    messages.value = listMsg;
    lastMsgKey = msgKey(listMsg);
    await scrollBottom();
  }

  async function doClaim() {
    if (!currentId.value) return;
    current.value = await claimSession(currentId.value);
    const listMsg = (await fetchMessages(currentId.value)) || [];
    messages.value = listMsg;
    lastMsgKey = msgKey(listMsg);
    await reload();
    await scrollBottom();
  }

  async function doClose() {
    if (!currentId.value) return;
    current.value = await closeSession(currentId.value);
    await reload();
  }

  async function doSend() {
    const text = draft.value.trim();
    if (!text || !currentId.value) return;
    const msg = await sendMessage(currentId.value, text);
    draft.value = '';
    if (!messages.value.find((m) => m.id === msg.id)) {
      messages.value.push(msg);
    }
    lastMsgKey = msgKey(messages.value);
    await scrollBottom();
    await reload();
  }

  function onKey(e: KeyboardEvent) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void doSend();
    }
  }

  async function scrollBottom() {
    await nextTick();
    if (msgBox.value) msgBox.value.scrollTop = msgBox.value.scrollHeight;
  }

  function appendMsg(msg: Recordable) {
    if (!msg?.id) return;
    if (!messages.value.find((m) => m.id === msg.id)) {
      messages.value.push(msg);
      lastMsgKey = msgKey(messages.value);
      void scrollBottom();
    }
  }

  function startPoll() {
    stopPoll();
    pollTimer = window.setInterval(() => {
      void pollOnce();
    }, 2000);
  }

  function stopPoll() {
    window.clearInterval(pollTimer);
    pollTimer = undefined;
  }

  async function pollOnce() {
    try {
      if (currentId.value) {
        const listMsg = (await fetchMessages(currentId.value)) || [];
        pollOk.value = true;
        const key = msgKey(listMsg);
        if (key !== lastMsgKey) {
          const grew = listMsg.length > messages.value.length;
          lastMsgKey = key;
          messages.value = listMsg;
          if (grew) await scrollBottom();
        }
      }
      // WS 未通时定期刷左侧列表未读/最近消息
      if (!wsConnected.value) {
        const now = Date.now();
        if (now - lastListReloadAt > 4000) {
          lastListReloadAt = now;
          await reload();
        }
      }
    } catch {
      /* ignore */
    }
  }

  function connectWs() {
    const userId = userStore.getUserInfo?.id;
    if (!userId) return;
    if (ws) {
      ws.onclose = null;
      try {
        ws.close();
      } catch {
        /* ignore */
      }
      ws = null;
    }
    const url = agentWsUrl(userId);
    try {
      ws = new WebSocket(url);
    } catch {
      wsConnected.value = false;
      scheduleReconnect();
      return;
    }
    ws.onopen = () => {
      wsConnected.value = true;
    };
    ws.onerror = () => {
      wsConnected.value = false;
    };
    ws.onclose = () => {
      wsConnected.value = false;
      window.clearTimeout(reconnectTimer);
      scheduleReconnect();
    };
    ws.onmessage = async (ev) => {
      try {
        const data = JSON.parse(ev.data);
        if (data.type === 'pong') return;
        if (data.session && data.session.id === currentId.value) {
          current.value = data.session;
        }
        if (data.type === 'session_new' || data.type === 'session_update') {
          await reload();
        }
        if (data.type === 'chat') {
          await reload();
          if (data.sessionId === currentId.value && data.message) {
            appendMsg(data.message);
          }
        }
      } catch {
        /* ignore */
      }
    };
    window.clearInterval(pingTimer);
    pingTimer = window.setInterval(() => {
      if (ws && ws.readyState === WebSocket.OPEN) ws.send('ping');
    }, 25000);
  }

  function scheduleReconnect() {
    window.clearTimeout(reconnectTimer);
    reconnectTimer = window.setTimeout(() => connectWs(), 5000);
  }

  onMounted(() => {
    connectWs();
    startPoll();
  });

  onBeforeUnmount(() => {
    stopPoll();
    window.clearInterval(pingTimer);
    window.clearTimeout(reconnectTimer);
    if (ws) {
      ws.onclose = null;
      ws.close();
    }
  });
</script>

<style scoped>
  .cs-page {
    display: grid;
    grid-template-columns: minmax(0, 1.1fr) minmax(320px, 0.9fr);
    gap: 12px;
    height: calc(100vh - 120px);
    max-height: calc(100vh - 120px);
    min-height: 480px;
    overflow: hidden;
  }
  .left {
    min-height: 0;
    min-width: 0;
    overflow: auto;
  }
  .right {
    background: #fff;
    border: 1px solid #f0f0f0;
    border-radius: 8px;
    display: flex;
    flex-direction: column;
    min-height: 0;
    height: 100%;
    max-height: 100%;
    overflow: hidden;
  }
  .right.empty {
    align-items: center;
    justify-content: center;
    color: #999;
  }
  .head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 14px;
    border-bottom: 1px solid #f0f0f0;
    flex-shrink: 0;
  }
  .title {
    font-weight: 600;
  }
  .sub {
    color: #888;
    font-size: 12px;
    margin-top: 2px;
  }
  .msgs {
    flex: 1 1 auto;
    min-height: 0;
    overflow-x: hidden;
    overflow-y: auto;
    padding: 12px;
    background: #f7f8fa;
  }
  .msg {
    margin-bottom: 10px;
  }
  .msg .meta {
    font-size: 12px;
    color: #999;
    margin-bottom: 4px;
  }
  .msg .bubble {
    display: inline-block;
    max-width: 85%;
    padding: 8px 10px;
    border-radius: 8px;
    background: #fff;
    white-space: pre-wrap;
    word-break: break-word;
  }
  .msg.agent .bubble {
    background: #e6f4ff;
  }
  .msg.user .bubble {
    background: #fff;
  }
  .msg.system .bubble {
    background: transparent;
    color: #888;
    padding: 0;
  }
  .composer {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 8px;
    padding: 10px;
    border-top: 1px solid #f0f0f0;
    flex-shrink: 0;
    background: #fff;
  }
  @media (max-width: 1100px) {
    .cs-page {
      grid-template-columns: 1fr;
      height: auto;
      max-height: none;
      overflow: visible;
    }
    .right {
      height: min(70vh, 640px);
      max-height: min(70vh, 640px);
    }
  }
</style>

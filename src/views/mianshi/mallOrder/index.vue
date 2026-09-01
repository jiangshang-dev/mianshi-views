<template>
  <div>
    <BasicTable @register="registerTable">
      <template #action="{ record }">
        <TableAction :actions="getActions(record)" />
      </template>
    </BasicTable>
    <ShipModal @register="registerShipModal" @success="reload" />
    <a-modal v-model:open="detailOpen" title="订单详情" :footer="null" width="720px">
      <a-descriptions :column="2" bordered size="small">
        <a-descriptions-item label="订单号" :span="2">{{ detail.orderNo }}</a-descriptions-item>
        <a-descriptions-item label="用户ID">{{ detail.userId }}</a-descriptions-item>
        <a-descriptions-item label="状态">{{ statusLabel(detail.status) }}</a-descriptions-item>
        <a-descriptions-item label="商品" :span="2">{{ detail.productName }}</a-descriptions-item>
        <a-descriptions-item label="形态">{{ goodsLabel(detail.goodsType) }}</a-descriptions-item>
        <a-descriptions-item label="支付">{{ payLabel(detail.payType) }}</a-descriptions-item>
        <a-descriptions-item label="数量">{{ detail.quantity }}</a-descriptions-item>
        <a-descriptions-item label="积分">{{ detail.pointsCost }}</a-descriptions-item>
        <a-descriptions-item label="货款(元)">{{ fenToYuan(detail.amountFen) }}</a-descriptions-item>
        <a-descriptions-item label="运费(元)">{{ fenToYuan(detail.freightFen) }}</a-descriptions-item>
        <a-descriptions-item label="实付(元)">{{ fenToYuan(detail.payAmountFen) }}</a-descriptions-item>
        <a-descriptions-item label="支付渠道">{{ detail.payChannel || '-' }}</a-descriptions-item>
        <a-descriptions-item label="收货人">{{ detail.receiverName || '-' }}</a-descriptions-item>
        <a-descriptions-item label="手机">{{ detail.receiverPhone || '-' }}</a-descriptions-item>
        <a-descriptions-item label="地区">{{ detail.receiverRegion || '-' }}</a-descriptions-item>
        <a-descriptions-item label="详细地址" :span="2">{{ detail.receiverDetail || '-' }}</a-descriptions-item>
        <a-descriptions-item label="物流公司">{{ detail.logisticsCompany || '-' }}</a-descriptions-item>
        <a-descriptions-item label="物流单号">{{ detail.logisticsNo || '-' }}</a-descriptions-item>
        <a-descriptions-item label="下单时间">{{ detail.createTime || '-' }}</a-descriptions-item>
        <a-descriptions-item label="支付时间">{{ detail.paidTime || '-' }}</a-descriptions-item>
        <a-descriptions-item label="发货时间">{{ detail.shipTime || '-' }}</a-descriptions-item>
        <a-descriptions-item label="收货时间">{{ detail.receiveTime || '-' }}</a-descriptions-item>
        <a-descriptions-item label="买家备注" :span="2">{{ detail.buyerRemark || '-' }}</a-descriptions-item>
        <a-descriptions-item label="后台备注" :span="2">{{ detail.adminRemark || '-' }}</a-descriptions-item>
      </a-descriptions>
    </a-modal>
  </div>
</template>
<script lang="ts" name="mianshi-mallOrder" setup>
  import { reactive, ref } from 'vue';
  import { BasicTable, TableAction } from '/@/components/Table';
  import { useModal } from '/@/components/Modal';
  import { useListPage } from '/@/hooks/system/useListPage';
  import { list, markPaid, cancelOrder } from './mallOrder.api';
  import { columns, fenToYuan, GOODS_TYPES, PAY_TYPES, searchFormSchema, statusLabel } from './mallOrder.data';
  import ShipModal from './MallShipModal.vue';

  const [registerShipModal, { openModal: openShipModal }] = useModal();
  const detailOpen = ref(false);
  const detail = reactive<Recordable>({});

  const { tableContext } = useListPage({
    designScope: 'mianshi-mallOrder',
    tableProps: {
      title: '商城订单',
      api: list,
      columns,
      formConfig: { schemas: searchFormSchema },
      actionColumn: { width: 240 },
      showIndexColumn: true,
    },
  });
  const [registerTable, { reload }] = tableContext;

  function goodsLabel(value?: string) {
    return GOODS_TYPES.find((item) => item.value === value)?.label || value || '-';
  }

  function payLabel(value?: string) {
    return PAY_TYPES.find((item) => item.value === value)?.label || value || '-';
  }

  function getActions(record) {
    const actions = [{ label: '详情', onClick: () => openDetail(record) }];
    if (record.status === 'pending_pay') {
      actions.push({
        label: '确认收款',
        popConfirm: { title: '确认已收到用户付款？', confirm: () => handlePaid(record) },
      });
    }
    if (record.status === 'paid' && record.goodsType === 'physical') {
      actions.push({ label: '发货', onClick: () => openShipModal(true, { record }) });
    }
    if (record.status !== 'received' && record.status !== 'cancelled') {
      actions.push({
        label: '关闭',
        popConfirm: { title: '关闭后将退库存；积分订单会退回积分', confirm: () => handleCancel(record) },
      });
    }
    return actions;
  }

  function openDetail(record) {
    Object.assign(detail, record);
    detailOpen.value = true;
  }

  async function handlePaid(record) {
    await markPaid(record.id);
    await reload();
  }

  async function handleCancel(record) {
    await cancelOrder(record.id);
    await reload();
  }
</script>

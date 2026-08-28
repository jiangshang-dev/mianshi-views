import { defHttp } from '/@/utils/http/axios';
import { Modal } from 'ant-design-vue';

enum Api {
  list = '/sys/fd/feedback/list',
  get = '/sys/fd/feedback/queryById',
  updateStatus = '/sys/fd/feedback/updateStatus',
  delete = '/sys/fd/feedback/delete',
  deleteBatch = '/sys/fd/feedback/deleteBatch',
}

export const list = (params) => defHttp.get({ url: Api.list, params });

export const queryById = (params) => defHttp.get({ url: Api.get, params });

export const updateStatus = (id: string | number, status: number) =>
  defHttp.put({ url: Api.updateStatus, params: { id, status } }, { joinParamsToUrl: true, successMessageMode: 'success' });

export const deleteOne = (params, handleSuccess) => {
  return defHttp.delete({ url: Api.delete, data: params }, { joinParamsToUrl: true }).then(() => {
    handleSuccess();
  });
};

export const batchDelete = (params, handleSuccess) => {
  Modal.confirm({
    title: '确认删除',
    content: '是否删除选中反馈',
    okText: '确认',
    cancelText: '取消',
    onOk: () => {
      return defHttp.delete({ url: Api.deleteBatch, data: params }, { joinParamsToUrl: true }).then(() => {
        handleSuccess();
      });
    },
  });
};

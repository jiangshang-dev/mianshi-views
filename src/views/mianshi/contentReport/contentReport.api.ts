import { defHttp } from '/@/utils/http/axios';
import { Modal } from 'ant-design-vue';

enum Api {
  list = '/sys/co/contentReport/list',
  get = '/sys/co/contentReport/queryById',
  updateStatus = '/sys/co/contentReport/updateStatus',
  delete = '/sys/co/contentReport/delete',
  deleteBatch = '/sys/co/contentReport/deleteBatch',
}

export const list = (params) => defHttp.get({ url: Api.list, params });

export const queryById = (params) => defHttp.get({ url: Api.get, params });

export const updateStatus = (id: string, status: number) =>
  defHttp.put({ url: Api.updateStatus, params: { id, status } }, { joinParamsToUrl: true, successMessageMode: 'success' });

export const deleteOne = (params, handleSuccess) => {
  return defHttp.delete({ url: Api.delete, data: params }, { joinParamsToUrl: true }).then(() => {
    handleSuccess();
  });
};

export const batchDelete = (params, handleSuccess) => {
  Modal.confirm({
    title: '确认删除',
    content: '是否删除选中举报',
    okText: '确认',
    cancelText: '取消',
    onOk: () => {
      return defHttp.delete({ url: Api.deleteBatch, data: params }, { joinParamsToUrl: true }).then(() => {
        handleSuccess();
      });
    },
  });
};

import { defHttp } from '/@/utils/http/axios';
import { Modal } from 'ant-design-vue';

enum Api {
  list = '/mianshi/aiSession/list',
  save = '/mianshi/aiSession/add',
  edit = '/mianshi/aiSession/edit',
  get = '/mianshi/aiSession/queryById',
  delete = '/mianshi/aiSession/delete',
  deleteBatch = '/mianshi/aiSession/deleteBatch',
  importExcel = '/mianshi/aiSession/importExcel',
  exportXls = '/mianshi/aiSession/exportXls',
  messages = '/mianshi/aiSession/messages',
}

export const getExportUrl = Api.exportXls;
export const getImportUrl = Api.importExcel;

export const list = (params) => defHttp.get({ url: Api.list, params });

export const saveOrUpdate = (params, isUpdate) => {
  return defHttp.post({ url: isUpdate ? Api.edit : Api.save, params });
};

export const queryById = (params) => defHttp.get({ url: Api.get, params });

export const listMessages = (sessionId: string) =>
  defHttp.get({ url: Api.messages, params: { sessionId } });

export const deleteOne = (params, handleSuccess) => {
  return defHttp.delete({ url: Api.delete, data: params }, { joinParamsToUrl: true }).then(() => {
    handleSuccess();
  });
};

export const batchDelete = (params, handleSuccess) => {
  Modal.confirm({
    title: '确认删除',
    content: '是否删除选中数据',
    okText: '确认',
    cancelText: '取消',
    onOk: () => {
      return defHttp.delete({ url: Api.deleteBatch, data: params }, { joinParamsToUrl: true }).then(() => {
        handleSuccess();
      });
    },
  });
};

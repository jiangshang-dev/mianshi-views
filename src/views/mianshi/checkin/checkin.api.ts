import { defHttp } from '/@/utils/http/axios';
import { Modal } from 'ant-design-vue';

enum Api {
  list = '/mianshi/checkin/list',
  save = '/mianshi/checkin/add',
  edit = '/mianshi/checkin/edit',
  get = '/mianshi/checkin/queryById',
  delete = '/mianshi/checkin/delete',
  deleteBatch = '/mianshi/checkin/deleteBatch',
  importExcel = '/mianshi/checkin/importExcel',
  exportXls = '/mianshi/checkin/exportXls',
}

export const getExportUrl = Api.exportXls;
export const getImportUrl = Api.importExcel;

export const list = (params) => defHttp.get({ url: Api.list, params });

export const saveOrUpdate = (params, isUpdate) => {
  return defHttp.post({ url: isUpdate ? Api.edit : Api.save, params });
};

export const queryById = (params) => defHttp.get({ url: Api.get, params });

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

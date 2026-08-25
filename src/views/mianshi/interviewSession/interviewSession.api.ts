import { defHttp } from '/@/utils/http/axios';
import { Modal } from 'ant-design-vue';

enum Api {
  list = '/mianshi/interviewSession/list',
  save = '/mianshi/interviewSession/add',
  edit = '/mianshi/interviewSession/edit',
  get = '/mianshi/interviewSession/queryById',
  delete = '/mianshi/interviewSession/delete',
  deleteBatch = '/mianshi/interviewSession/deleteBatch',
  importExcel = '/mianshi/interviewSession/importExcel',
  exportXls = '/mianshi/interviewSession/exportXls',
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

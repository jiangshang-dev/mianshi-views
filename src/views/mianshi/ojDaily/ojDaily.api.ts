import { defHttp } from '/@/utils/http/axios';
import { Modal } from 'ant-design-vue';

enum Api {
  list = '/mianshi/ojDaily/list',
  save = '/mianshi/ojDaily/add',
  edit = '/mianshi/ojDaily/edit',
  get = '/mianshi/ojDaily/queryById',
  delete = '/mianshi/ojDaily/delete',
  deleteBatch = '/mianshi/ojDaily/deleteBatch',
  importExcel = '/mianshi/ojDaily/importExcel',
  exportXls = '/mianshi/ojDaily/exportXls',
}

export const getExportUrl = Api.exportXls;
export const getImportUrl = Api.importExcel;
export const list = (params) => defHttp.get({ url: Api.list, params });
export const saveOrUpdate = (params, isUpdate) => defHttp.post({ url: isUpdate ? Api.edit : Api.save, params });
export const queryById = (params) => defHttp.get({ url: Api.get, params });
export const deleteOne = (params, handleSuccess) =>
  defHttp.delete({ url: Api.delete, data: params }, { joinParamsToUrl: true }).then(() => handleSuccess());
export const batchDelete = (params, handleSuccess) => {
  Modal.confirm({
    title: '确认删除',
    content: '是否删除选中数据',
    okText: '确认',
    cancelText: '取消',
    onOk: () => defHttp.delete({ url: Api.deleteBatch, data: params }, { joinParamsToUrl: true }).then(() => handleSuccess()),
  });
};

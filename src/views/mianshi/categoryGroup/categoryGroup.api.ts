import { defHttp } from '/@/utils/http/axios';
import { Modal } from 'ant-design-vue';

enum Api {
  list = '/mianshi/categoryGroup/list',
  listAll = '/mianshi/categoryGroup/listAll',
  save = '/mianshi/categoryGroup/add',
  edit = '/mianshi/categoryGroup/edit',
  get = '/mianshi/categoryGroup/queryById',
  delete = '/mianshi/categoryGroup/delete',
  deleteBatch = '/mianshi/categoryGroup/deleteBatch',
  importExcel = '/mianshi/categoryGroup/importExcel',
  exportXls = '/mianshi/categoryGroup/exportXls',
}

export const getExportUrl = Api.exportXls;
export const getImportUrl = Api.importExcel;

export const list = (params) => defHttp.get({ url: Api.list, params });

export const listAllGroups = () => {
  return defHttp.get({ url: Api.listAll }).then((list: any[]) => {
    return (list || []).map((item) => ({
      ...item,
      label: item.title && item.title !== item.name ? `${item.title}（${item.name}）` : item.name,
      value: item.name,
    }));
  });
};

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
    content: '是否删除选中分区？分区下还有分类时无法删除。',
    okText: '确认',
    cancelText: '取消',
    onOk: () => {
      return defHttp.delete({ url: Api.deleteBatch, data: params }, { joinParamsToUrl: true }).then(() => {
        handleSuccess();
      });
    },
  });
};

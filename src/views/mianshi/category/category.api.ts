import { defHttp } from '/@/utils/http/axios';
import { Modal } from 'ant-design-vue';

enum Api {
  list = '/mianshi/category/list',
  listAll = '/mianshi/category/listAll',
  save = '/mianshi/category/add',
  edit = '/mianshi/category/edit',
  get = '/mianshi/category/queryById',
  delete = '/mianshi/category/delete',
  deleteBatch = '/mianshi/category/deleteBatch',
  importExcel = '/mianshi/category/importExcel',
  exportXls = '/mianshi/category/exportXls',
}

export const getExportUrl = Api.exportXls;
export const getImportUrl = Api.importExcel;

export const list = (params) => defHttp.get({ url: Api.list, params });

/** 已上传的图片路径，不能当 emoji 拼进下拉文案 */
export function isUploadedIcon(icon?: string): boolean {
  if (!icon) {
    return false;
  }
  return /^(https?:)?\/\//i.test(icon) || icon.includes('/') || /\.(png|jpe?g|gif|webp|svg|bmp)$/i.test(icon);
}

export const listAllCategories = (params?: Record<string, any>) => {
  return defHttp.get({ url: Api.listAll, params }).then((list: any[]) => {
    return (list || []).map((item) => ({
      ...item,
      label: `${item.groupName || '技能'} · ${item.name}`,
    }));
  });
};

/** 按类型拉取分类，级联第二级只用分类名 */
export const listCategoriesByGroup = (params?: Record<string, any>) => {
  if (!params?.groupName) {
    return Promise.resolve([]);
  }
  return defHttp.get({ url: Api.listAll, params }).then((list: any[]) => {
    return (list || []).map((item) => ({
      ...item,
      label: item.name,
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

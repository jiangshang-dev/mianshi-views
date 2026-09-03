import { defHttp } from '/@/utils/http/axios';
import { Modal } from 'ant-design-vue';

enum Api {
  list = '/mianshi/blogCategory/list',
  listAll = '/mianshi/blogCategory/listAll',
  save = '/mianshi/blogCategory/add',
  edit = '/mianshi/blogCategory/edit',
  get = '/mianshi/blogCategory/queryById',
  delete = '/mianshi/blogCategory/delete',
  deleteBatch = '/mianshi/blogCategory/deleteBatch',
}

export const list = (params) => defHttp.get({ url: Api.list, params });
export const listAll = () => defHttp.get({ url: Api.listAll });
export const saveOrUpdate = (params, isUpdate) => defHttp.post({ url: isUpdate ? Api.edit : Api.save, params });
export const queryById = (params) => defHttp.get({ url: Api.get, params });
export const deleteOne = (params, handleSuccess) =>
  defHttp.delete({ url: Api.delete, data: params }, { joinParamsToUrl: true }).then(() => handleSuccess());
export const batchDelete = (params, handleSuccess) => {
  Modal.confirm({
    title: '确认删除',
    content: '是否删除选中分类',
    okText: '确认',
    cancelText: '取消',
    onOk: () => defHttp.delete({ url: Api.deleteBatch, data: params }, { joinParamsToUrl: true }).then(() => handleSuccess()),
  });
};

import { defHttp } from '/@/utils/http/axios';
import { Modal } from 'ant-design-vue';

enum Api {
  list = '/mianshi/forumCategory/list',
  listAll = '/mianshi/forumCategory/listAll',
  save = '/mianshi/forumCategory/add',
  edit = '/mianshi/forumCategory/edit',
  get = '/mianshi/forumCategory/queryById',
  delete = '/mianshi/forumCategory/delete',
  deleteBatch = '/mianshi/forumCategory/deleteBatch',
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

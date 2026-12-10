import { defHttp } from '/@/utils/http/axios';
import { Modal } from 'ant-design-vue';

enum Api {
  list = '/mianshi/blogArticle/list',
  save = '/mianshi/blogArticle/add',
  edit = '/mianshi/blogArticle/edit',
  get = '/mianshi/blogArticle/queryById',
  delete = '/mianshi/blogArticle/delete',
  deleteBatch = '/mianshi/blogArticle/deleteBatch',
  toggleRecommend = '/mianshi/blogArticle/toggleRecommend',
  syncEs = '/mianshi/blogArticle/syncEs',
  panLinks = '/mianshi/blogArticle/panLinks',
}

export const list = (params) => defHttp.get({ url: Api.list, params });
export const saveOrUpdate = (params, isUpdate) => defHttp.post({ url: isUpdate ? Api.edit : Api.save, params });
export const toggleRecommend = (id, recommend) =>
  defHttp.post({ url: Api.toggleRecommend, params: { id, recommend } }, { joinParamsToUrl: true });
export const queryById = (params) => defHttp.get({ url: Api.get, params });
export const queryPanLinks = (id: string) =>
  defHttp.get({ url: `${Api.panLinks}/${id}` });
export const syncEs = () => defHttp.post({ url: Api.syncEs });
export const deleteOne = (params, handleSuccess) =>
  defHttp.delete({ url: Api.delete, data: params }, { joinParamsToUrl: true }).then(() => handleSuccess());
export const batchDelete = (params, handleSuccess) => {
  Modal.confirm({
    title: '确认删除',
    content: '是否删除选中文章',
    okText: '确认',
    cancelText: '取消',
    onOk: () => defHttp.delete({ url: Api.deleteBatch, data: params }, { joinParamsToUrl: true }).then(() => handleSuccess()),
  });
};

import { defHttp } from '/@/utils/http/axios';
import { Modal } from 'ant-design-vue';

enum Api {
  list = '/mianshi/forumReply/list',
  tree = '/mianshi/forumReply/tree',
  edit = '/mianshi/forumReply/edit',
  toggleFeatured = '/mianshi/forumReply/toggleFeatured',
  get = '/mianshi/forumReply/queryById',
  delete = '/mianshi/forumReply/delete',
  deleteBatch = '/mianshi/forumReply/deleteBatch',
}

export const list = (params) => defHttp.get({ url: Api.list, params });
export const listTree = (postId: string) => defHttp.get({ url: Api.tree, params: { postId } });
export const saveOrUpdate = (params) => defHttp.post({ url: Api.edit, params });
export const toggleFeatured = (id: string, featured: number) =>
  defHttp.post({ url: Api.toggleFeatured, params: { id, featured } }, { joinParamsToUrl: true });
export const queryById = (params) => defHttp.get({ url: Api.get, params });
export const deleteOne = (params, handleSuccess) =>
  defHttp.delete({ url: Api.delete, data: params }, { joinParamsToUrl: true }).then(() => handleSuccess());
export const batchDelete = (params, handleSuccess) => {
  Modal.confirm({
    title: '确认删除',
    content: '是否删除选中回帖',
    okText: '确认',
    cancelText: '取消',
    onOk: () => defHttp.delete({ url: Api.deleteBatch, data: params }, { joinParamsToUrl: true }).then(() => handleSuccess()),
  });
};

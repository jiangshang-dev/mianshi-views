import { defHttp } from '/@/utils/http/axios';
import { Modal } from 'ant-design-vue';

enum Api {
  list = '/mianshi/blogComment/list',
  tree = '/mianshi/blogComment/tree',
  edit = '/mianshi/blogComment/edit',
  get = '/mianshi/blogComment/queryById',
  delete = '/mianshi/blogComment/delete',
  deleteBatch = '/mianshi/blogComment/deleteBatch',
}

export const list = (params) => defHttp.get({ url: Api.list, params });
export const listTree = (articleId: string) => defHttp.get({ url: Api.tree, params: { articleId } });
export const saveOrUpdate = (params) => defHttp.post({ url: Api.edit, params });
export const queryById = (params) => defHttp.get({ url: Api.get, params });
export const deleteOne = (params, handleSuccess) =>
  defHttp.delete({ url: Api.delete, data: params }, { joinParamsToUrl: true }).then(() => handleSuccess());
export const batchDelete = (params, handleSuccess) => {
  Modal.confirm({
    title: '确认删除',
    content: '是否删除选中评论及其回复',
    okText: '确认',
    cancelText: '取消',
    onOk: () => defHttp.delete({ url: Api.deleteBatch, data: params }, { joinParamsToUrl: true }).then(() => handleSuccess()),
  });
};

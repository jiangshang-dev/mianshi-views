import { defHttp } from '/@/utils/http/axios';

enum Api {
  list = '/mianshi/mallOrder/list',
  get = '/mianshi/mallOrder/queryById',
  markPaid = '/mianshi/mallOrder/markPaid',
  ship = '/mianshi/mallOrder/ship',
  cancel = '/mianshi/mallOrder/cancel',
}

export const list = (params) => defHttp.get({ url: Api.list, params });
export const queryById = (params) => defHttp.get({ url: Api.get, params });

export const markPaid = (id: string, remark?: string) =>
  defHttp.post({ url: Api.markPaid, params: { id, remark } }, { joinParamsToUrl: true, successMessageMode: 'success' });

export const ship = (id: string, data: Recordable) =>
  defHttp.post({ url: `${Api.ship}?id=${id}`, params: data }, { successMessageMode: 'success' });

export const cancelOrder = (id: string, remark?: string) =>
  defHttp.post({ url: Api.cancel, params: { id, remark } }, { joinParamsToUrl: true, successMessageMode: 'success' });

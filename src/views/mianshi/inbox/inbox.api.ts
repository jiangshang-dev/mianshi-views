import { defHttp } from '/@/utils/http/axios';

enum Api {
  list = '/mianshi/inbox/list',
  send = '/mianshi/inbox/send',
}

export const list = (params) => defHttp.get({ url: Api.list, params });

export const sendInbox = (params) =>
  defHttp.post({ url: Api.send, params }, { successMessageMode: 'success' });

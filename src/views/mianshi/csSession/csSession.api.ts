import { defHttp } from '/@/utils/http/axios';

enum Api {
  list = '/mianshi/cs/session/list',
  messages = '/mianshi/cs/session',
}

export const list = (params) => defHttp.get({ url: Api.list, params });

export const fetchMessages = (id: string) =>
  defHttp.get({ url: `${Api.messages}/${id}/messages`, params: { limit: 200 } });

export const claimSession = (id: string) => defHttp.post({ url: `${Api.messages}/${id}/claim` });

export const sendMessage = (id: string, content: string) =>
  defHttp.post({ url: `${Api.messages}/${id}/messages`, params: {}, data: { content } });

export const closeSession = (id: string) => defHttp.post({ url: `${Api.messages}/${id}/close` });

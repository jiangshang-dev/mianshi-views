import { defHttp } from '/@/utils/http/axios';

enum Api {
  list = '/mianshi/listenTurn/list',
  get = '/mianshi/listenTurn/queryById',
}

export const list = (params) => defHttp.get({ url: Api.list, params });

export const queryById = (params) => defHttp.get({ url: Api.get, params });

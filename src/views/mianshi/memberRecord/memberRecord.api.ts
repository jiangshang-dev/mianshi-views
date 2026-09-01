import { defHttp } from '/@/utils/http/axios';

enum Api {
  list = '/mianshi/memberRecord/list',
  gift = '/mianshi/memberRecord/gift',
}

export const list = (params) => defHttp.get({ url: Api.list, params });
export const gift = (params) => defHttp.post({ url: Api.gift, params });

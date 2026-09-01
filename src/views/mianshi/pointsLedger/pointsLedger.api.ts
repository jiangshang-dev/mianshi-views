import { defHttp } from '/@/utils/http/axios';

enum Api {
  list = '/mianshi/pointsLedger/list',
  adjust = '/mianshi/pointsLedger/adjust',
}

export const list = (params) => defHttp.get({ url: Api.list, params });

export const adjust = (params) =>
  defHttp.post({ url: Api.adjust, params }, { successMessageMode: 'success' });

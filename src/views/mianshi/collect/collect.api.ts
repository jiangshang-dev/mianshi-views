import { defHttp } from '/@/utils/http/axios';
import { useGlobSetting } from '/@/hooks/setting';
import { getToken } from '/@/utils/auth';

enum Api {
  list = '/mianshi/collect/list',
  run = '/mianshi/collect/run',
  latest = '/mianshi/collect/latest',
}

export const list = (params) => defHttp.get({ url: Api.list, params });

export const getLatest = () => defHttp.get({ url: Api.latest });

export const runCollect = (params) =>
  defHttp.post({ url: Api.run, params }, { successMessageMode: 'none' });

/** EventSource 不能带 Header，token 走 query（JwtFilter 已支持） */
export function collectProgressUrl(taskId: string) {
  const glob = useGlobSetting();
  const base = `${glob.apiUrl || ''}${glob.urlPrefix || ''}`;
  return `${base}/mianshi/collect/progress/${taskId}?token=${encodeURIComponent(String(getToken() || ''))}`;
}

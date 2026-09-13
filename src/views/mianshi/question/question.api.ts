import { defHttp } from '/@/utils/http/axios';
import { Modal } from 'ant-design-vue';
import { useGlobSetting } from '/@/hooks/setting';
import { getToken } from '/@/utils/auth';

export type PolishFieldType = 'content' | 'interviewAnswer';

export interface AiPolishRequest {
  fieldType: PolishFieldType;
  title?: string;
  categoryName?: string;
  content: string;
  questionId?: string;
  userId?: string;
}

export interface AiChatChunk {
  type: string;
  delta?: string;
  markdown?: string;
  thinking?: string;
  sessionId?: string;
  createdAt?: number;
}

enum Api {
  list = '/mianshi/question/list',
  save = '/mianshi/question/add',
  edit = '/mianshi/question/edit',
  get = '/mianshi/question/queryById',
  delete = '/mianshi/question/delete',
  deleteBatch = '/mianshi/question/deleteBatch',
  importExcel = '/mianshi/question/importExcel',
  exportXls = '/mianshi/question/exportXls',
  syncEs = '/mianshi/question/syncEs',
}

export const getExportUrl = Api.exportXls;
export const getImportUrl = Api.importExcel;

export const list = (params) => defHttp.get({ url: Api.list, params });
export const syncEs = () => defHttp.post({ url: Api.syncEs });

export const saveOrUpdate = (params, isUpdate) => {
  return defHttp.post({ url: isUpdate ? Api.edit : Api.save, params });
};

export const queryById = (params) => defHttp.get({ url: Api.get, params });

export const deleteOne = (params, handleSuccess) => {
  return defHttp.delete({ url: Api.delete, data: params }, { joinParamsToUrl: true }).then(() => {
    handleSuccess();
  });
};

export const batchDelete = (params, handleSuccess) => {
  Modal.confirm({
    title: '确认删除',
    content: '是否删除选中数据',
    okText: '确认',
    cancelText: '取消',
    onOk: () => {
      return defHttp.delete({ url: Api.deleteBatch, data: params }, { joinParamsToUrl: true }).then(() => {
        handleSuccess();
      });
    },
  });
};

export interface PolishStreamHandlers {
  onChunk: (chunk: AiChatChunk) => void;
  signal?: AbortSignal;
}

/** POST /api/ai/polish，事件格式与面试 Flux 相同 */
export async function streamPolish(params: AiPolishRequest, handlers: PolishStreamHandlers): Promise<void> {
  const glob = useGlobSetting();
  const base = `${glob.apiUrl || ''}${glob.urlPrefix || ''}`;
  const resp = await fetch(`${base}/api/ai/polish`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'text/event-stream',
      'X-Access-Token': String(getToken() || ''),
    },
    body: JSON.stringify(params),
    signal: handlers.signal,
  });
  if (!resp.ok || !resp.body) {
    throw new Error(resp.statusText || '润色接口请求失败');
  }
  const reader = resp.body.getReader();
  const decoder = new TextDecoder('utf-8');
  let buf = '';
  while (true) {
    const { done, value } = await reader.read();
    if (done) {
      break;
    }
    buf += decoder.decode(value, { stream: true });
    const blocks = buf.split('\n\n');
    buf = blocks.pop() || '';
    for (const block of blocks) {
      const chunk = parseSseBlock(block);
      if (chunk) {
        handlers.onChunk(chunk);
      }
    }
  }
  const last = parseSseBlock(buf);
  if (last) {
    handlers.onChunk(last);
  }
}

function parseSseBlock(block: string): AiChatChunk | null {
  const lines = block.split('\n');
  for (const line of lines) {
    if (!line.startsWith('data:')) {
      continue;
    }
    const raw = line.slice(5).trim();
    if (!raw || raw === '[DONE]') {
      continue;
    }
    try {
      return JSON.parse(raw) as AiChatChunk;
    } catch {
      return null;
    }
  }
  return null;
}

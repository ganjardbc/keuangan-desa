import api from '@/plugins/axios.ts';

export const getListlog-audit = async (data: any, options:any = {}) => {
  return await api.get(
    '/api/log-audit',
    { params: data, ...(options || {}) },
  );
};

export const getDetaillog-audit = async (id: string|number, options:any = {}) => {
  return await api.get(
    `/api/log-audit/${id}`,
    { ...(options || {}) },
  );
};

export const postlog-audit = async (data: any, options:any = {}) => {
  return await api.post(
    `/api/log-audit`,
    data,
    { ...(options || {}) },
  );
};

export const putlog-audit = async (id: string|number, data: any, options:any = {}) => {
  return await api.put(
    `/api/log-audit/${id}`,
    data,
    { ...(options || {}) },
  );
};

import api from '@/plugins/axios.ts';

export const getListkuitansi = async (data: any, options:any = {}) => {
  return await api.get(
    '/api/kuitansi',
    { params: data, ...(options || {}) },
  );
};

export const getDetailkuitansi = async (id: string|number, options:any = {}) => {
  return await api.get(
    `/api/kuitansi/${id}`,
    { ...(options || {}) },
  );
};

export const postkuitansi = async (data: any, options:any = {}) => {
  return await api.post(
    `/api/kuitansi`,
    data,
    { ...(options || {}) },
  );
};

export const putkuitansi = async (id: string|number, data: any, options:any = {}) => {
  return await api.put(
    `/api/kuitansi/${id}`,
    data,
    { ...(options || {}) },
  );
};

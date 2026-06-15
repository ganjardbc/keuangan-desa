import api from '@/plugins/axios.ts';

export const getListwarga = async (data: any, options:any = {}) => {
  return await api.get(
    '/api/warga',
    { params: data, ...(options || {}) },
  );
};

export const getDetailwarga = async (id: string|number, options:any = {}) => {
  return await api.get(
    `/api/warga/${id}`,
    { ...(options || {}) },
  );
};

export const postwarga = async (data: any, options:any = {}) => {
  return await api.post(
    `/api/warga`,
    data,
    { ...(options || {}) },
  );
};

export const putwarga = async (id: string|number, data: any, options:any = {}) => {
  return await api.put(
    `/api/warga/${id}`,
    data,
    { ...(options || {}) },
  );
};

import api from '@/plugins/axios.ts';

export const getListiuran = async (data: any, options:any = {}) => {
  return await api.get(
    '/api/iuran',
    { params: data, ...(options || {}) },
  );
};

export const getDetailiuran = async (id: string|number, options:any = {}) => {
  return await api.get(
    `/api/iuran/${id}`,
    { ...(options || {}) },
  );
};

export const postiuran = async (data: any, options:any = {}) => {
  return await api.post(
    `/api/iuran`,
    data,
    { ...(options || {}) },
  );
};

export const putiuran = async (id: string|number, data: any, options:any = {}) => {
  return await api.put(
    `/api/iuran/${id}`,
    data,
    { ...(options || {}) },
  );
};

import api from '@/plugins/axios.ts';

export const getListkas = async (data: any, options:any = {}) => {
  return await api.get(
    '/api/kas',
    { params: data, ...(options || {}) },
  );
};

export const getDetailkas = async (id: string|number, options:any = {}) => {
  return await api.get(
    `/api/kas/${id}`,
    { ...(options || {}) },
  );
};

export const postkas = async (data: any, options:any = {}) => {
  return await api.post(
    `/api/kas`,
    data,
    { ...(options || {}) },
  );
};

export const putkas = async (id: string|number, data: any, options:any = {}) => {
  return await api.put(
    `/api/kas/${id}`,
    data,
    { ...(options || {}) },
  );
};

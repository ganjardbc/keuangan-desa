import api from '@/plugins/axios.ts';

export const getListusers = async (data: any, options:any = {}) => {
  return await api.get(
    '/api/users',
    { params: data, ...(options || {}) },
  );
};

export const getDetailusers = async (id: string|number, options:any = {}) => {
  return await api.get(
    `/api/users/${id}`,
    { ...(options || {}) },
  );
};

export const postusers = async (data: any, options:any = {}) => {
  return await api.post(
    `/api/users`,
    data,
    { ...(options || {}) },
  );
};

export const putusers = async (id: string|number, data: any, options:any = {}) => {
  return await api.put(
    `/api/users/${id}`,
    data,
    { ...(options || {}) },
  );
};

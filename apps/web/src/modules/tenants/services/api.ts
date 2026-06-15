import api from '@/plugins/axios.ts';

export const getListtenants = async (data: any, options:any = {}) => {
  return await api.get(
    '/api/tenants',
    { params: data, ...(options || {}) },
  );
};

export const getDetailtenants = async (id: string|number, options:any = {}) => {
  return await api.get(
    `/api/tenants/${id}`,
    { ...(options || {}) },
  );
};

export const posttenants = async (data: any, options:any = {}) => {
  return await api.post(
    `/api/tenants`,
    data,
    { ...(options || {}) },
  );
};

export const puttenants = async (id: string|number, data: any, options:any = {}) => {
  return await api.put(
    `/api/tenants/${id}`,
    data,
    { ...(options || {}) },
  );
};

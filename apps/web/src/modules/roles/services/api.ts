import api from '@/plugins/axios.ts';

export const getListroles = async (data: any, options:any = {}) => {
  return await api.get(
    '/api/roles',
    { params: data, ...(options || {}) },
  );
};

export const getDetailroles = async (id: string|number, options:any = {}) => {
  return await api.get(
    `/api/roles/${id}`,
    { ...(options || {}) },
  );
};

export const postroles = async (data: any, options:any = {}) => {
  return await api.post(
    `/api/roles`,
    data,
    { ...(options || {}) },
  );
};

export const putroles = async (id: string|number, data: any, options:any = {}) => {
  return await api.put(
    `/api/roles/${id}`,
    data,
    { ...(options || {}) },
  );
};

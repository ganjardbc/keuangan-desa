import api from '@/plugins/axios.ts';

export const getListprojek = async (data: any, options:any = {}) => {
  return await api.get(
    '/api/projek',
    { params: data, ...(options || {}) },
  );
};

export const getDetailprojek = async (id: string|number, options:any = {}) => {
  return await api.get(
    `/api/projek/${id}`,
    { ...(options || {}) },
  );
};

export const postprojek = async (data: any, options:any = {}) => {
  return await api.post(
    `/api/projek`,
    data,
    { ...(options || {}) },
  );
};

export const putprojek = async (id: string|number, data: any, options:any = {}) => {
  return await api.put(
    `/api/projek/${id}`,
    data,
    { ...(options || {}) },
  );
};

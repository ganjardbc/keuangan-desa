import api from '@/plugins/axios.ts';

export const getListrekap-iuran = async (data: any, options:any = {}) => {
  return await api.get(
    '/api/rekap-iuran',
    { params: data, ...(options || {}) },
  );
};

export const getDetailrekap-iuran = async (id: string|number, options:any = {}) => {
  return await api.get(
    `/api/rekap-iuran/${id}`,
    { ...(options || {}) },
  );
};

export const postrekap-iuran = async (data: any, options:any = {}) => {
  return await api.post(
    `/api/rekap-iuran`,
    data,
    { ...(options || {}) },
  );
};

export const putrekap-iuran = async (id: string|number, data: any, options:any = {}) => {
  return await api.put(
    `/api/rekap-iuran/${id}`,
    data,
    { ...(options || {}) },
  );
};

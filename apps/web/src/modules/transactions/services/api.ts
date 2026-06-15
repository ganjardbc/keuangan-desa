import api from '@/plugins/axios.ts';

export const getListtransactions = async (data: any, options:any = {}) => {
  return await api.get(
    '/api/transactions',
    { params: data, ...(options || {}) },
  );
};

export const getDetailtransactions = async (id: string|number, options:any = {}) => {
  return await api.get(
    `/api/transactions/${id}`,
    { ...(options || {}) },
  );
};

export const posttransactions = async (data: any, options:any = {}) => {
  return await api.post(
    `/api/transactions`,
    data,
    { ...(options || {}) },
  );
};

export const puttransactions = async (id: string|number, data: any, options:any = {}) => {
  return await api.put(
    `/api/transactions/${id}`,
    data,
    { ...(options || {}) },
  );
};

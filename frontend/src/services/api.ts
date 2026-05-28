import axios from 'axios';
import { WorkLog, WorkType, CreateWorkLogDto, UpdateWorkLogDto } from '../types';

const api = axios.create({
  baseURL: '/api',
});

export const workLogsApi = {
  getAll: async (params?: { startDate?: string; endDate?: string }) => {
    const response = await api.get<WorkLog[]>('/work-logs', { params });
    return response.data;
  },

  getById: async (id: number) => {
    const response = await api.get<WorkLog>(`/work-logs/${id}`);
    return response.data;
  },

  create: async (data: CreateWorkLogDto) => {
    const response = await api.post<WorkLog>('/work-logs', data);
    return response.data;
  },

  update: async (id: number, data: UpdateWorkLogDto) => {
    const response = await api.put<WorkLog>(`/work-logs/${id}`, data);
    return response.data;
  },

  delete: async (id: number) => {
    await api.delete(`/work-logs/${id}`);
  },
};

export const workTypesApi = {
  getAll: async () => {
    const response = await api.get<WorkType[]>('/work-types');
    return response.data;
  },
};

export default api;
import axios from 'axios';
import { API_CONFIG } from '../config/api';
import type { DadosEfetivo } from '../types/sgpm';

export const api = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  headers: API_CONFIG.DEFAULT_HEADERS,
});

export const fetchTotaisPorCR = async (): Promise<DadosEfetivo> => {
  try {
    const response = await api.get('/totais-por-cr');
    return response.data;
  } catch {
    return {};
  }
};

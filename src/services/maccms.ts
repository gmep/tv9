import axios from 'axios';
import axiosRetry from 'axios-retry';

axiosRetry(axios, { retries: 3, retryDelay: axiosRetry.exponentialDelay });

const fetchWithTimeout = (url: string, timeout = 10000) => {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), timeout);
  return axios
    .get(url, { signal: ctrl.signal, headers: { 'User-Agent': 'StreamHub/1.0' } })
    .finally(() => clearTimeout(t));
};

export async function searchFromSite(apiUrl: string, keyword: string, page = 1) {
  const url = `${apiUrl}?ac=videolist&wd=${encodeURIComponent(keyword)}&pg=${page}`;
  const { data } = await fetchWithTimeout(url);
  return data;
}

export async function getDetailFromSite(apiUrl: string, ids: number) {
  const url = `${apiUrl}?ac=videolist&ids=${ids}`;
  const { data } = await fetchWithTimeout(url);
  return data;
}
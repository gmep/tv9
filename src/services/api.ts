import { searchFromSite, getDetailFromSite } from './maccms';
import { getCache, setCache } from '@/lib/cache';
import config from '../../config.json';
import { VideoItem } from '@/types';

async function _searchAllSites(keyword: string, page = 1): Promise<VideoItem[]> {
  const promises = Object.entries(config.api_site).map(async ([key, site]) => {
    try {
      const data = await searchFromSite(site.api, keyword, page);
      return data.list?.map((v: VideoItem) => ({ ...v, siteKey: key })) || [];
    } catch (err) {
      console.error(`Search failed for site ${key}:`, err);
      return [];
    }
  });
  const res = await Promise.allSettled(promises);
  return res
    .filter((r) => r.status === 'fulfilled')
    .flatMap((r: any) => r.value);
}

export async function searchAllSites(keyword: string, page = 1): Promise<VideoItem[]> {
  const key = `s:${keyword}:p:${page}`;
  let data = await getCache<VideoItem[]>(key);
  if (!data) {
    data = await _searchAllSites(keyword, page);
    await setCache(key, data);
  }
  return data;
}

export async function getDetail(siteKey: string, id: number) {
  const site = config.api_site[siteKey];
  if (!site) return null;
  const key = `d:${siteKey}:${id}`;
  let data = await getCache<VideoItem>(key);
  if (!data) {
    try {
      const res = await getDetailFromSite(site.api, id);
      data = res.list?.[0] || null;
      if (data) await setCache(key, data);
    } catch (err) {
      console.error(`Detail fetch failed for ${siteKey}:${id}`, err);
      data = null;
    }
  }
  return data;
}
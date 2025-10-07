import config from '../../../../config.json';

export async function GET() {
  return Response.json({
    cache_time: config.cache_time,
    api_site: config.api_site,
  });
}
import Redis from 'ioredis';

// 处理环境变量不存在的情况
const redisUrl = process.env.REDIS_URL || '';
export const redis = redisUrl 
  ? new Redis(redisUrl) 
  : new Redis({
      host: 'localhost',
      port: 6379,
      retryStrategy: (times) => Math.min(times * 50, 2000),
    });

// 监听错误事件
redis.on('error', (err) => {
  console.error('Redis connection error:', err);
});
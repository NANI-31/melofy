import { redis } from "../config";

class CacheService {
  async set<T>(key: string, value: T, ttlSeconds = 60): Promise<void> {
    if (!redis) return;

    await redis.set(key, JSON.stringify(value), "EX", ttlSeconds);
  }

  async get<T>(key: string): Promise<T | null> {
    if (!redis) return null;

    const data = await redis.get(key);
    if (!data) return null;

    return JSON.parse(data) as T;
  }

  async delete(key: string): Promise<void> {
    if (!redis) return;

    await redis.del(key);
  }
}

export const cacheService = new CacheService();

import Redis from "ioredis";
import { env } from "./env";

let redis: Redis | null = null;

if (env.REDIS_URL) {
  redis = new Redis(env.REDIS_URL);

  redis.on("connect", () => {
    console.log("✅ Redis connected");
  });

  redis.on("error", (err) => {
    console.error("❌ Redis error:", err);
  });
}

export { redis };

// export const connectRedis = async (): Promise<void> => {
//   if (!redis) return;

//   try {
//     await redis.connect();
//   } catch (error) {
//     console.error("❌ Redis connection failed:", error);
//     process.exit(1);
//   }
// };

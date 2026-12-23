import { ConnectionOptions } from "bullmq";

function buildRedisConnectionOptions(): ConnectionOptions {
  const redisUrl = process.env.REDIS_URL;

  if (redisUrl) {
    const parsed = new URL(redisUrl);
    const useTls = parsed.protocol === "rediss:" || process.env.REDIS_TLS === "true";

    return {
      host: parsed.hostname,
      port: parsed.port ? parseInt(parsed.port, 10) : 6379,
      username: parsed.username ? decodeURIComponent(parsed.username) : undefined,
      password: parsed.password ? decodeURIComponent(parsed.password) : undefined,
      ...(useTls ? { tls: {} } : {}),
      maxRetriesPerRequest: null, // Required by BullMQ
      enableReadyCheck: false
    };
  }

  const host = process.env.REDIS_HOST || "localhost";
  const port = parseInt(process.env.REDIS_PORT || "6379", 10);
  const password = process.env.REDIS_PASSWORD || undefined;
  const useTls = process.env.REDIS_TLS === "true" || host.endsWith(".upstash.io");

  return {
    host,
    port,
    password,
    ...(useTls ? { tls: {} } : {}),
    maxRetriesPerRequest: null, // Required by BullMQ
    enableReadyCheck: false
  };
}

export const redisConnectionOptions: ConnectionOptions = buildRedisConnectionOptions();

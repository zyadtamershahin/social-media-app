import { createClient, RedisClientType } from "redis";
import { env } from "../../config/env.service";

export class redis_service {
  private client: RedisClientType;

  constructor() {
    if (!env.redis_key) {
      throw new Error("Missing redis_key in environment configuration.");
    }

    this.client = createClient({
      url: env.redis_key,
    });
  }

  handle_connection() {
    this.client.on("error", (error: Error) => {
      console.log(error);
    });
  }

  async connect() {
    if (!this.client.isOpen) {
      await this.client.connect();
      console.log("redis connected");
    }
  }

  get(key: string) {
    return this.client.get(key);
  }

  set(key: string, value: string, EX: number) {
    return this.client.set(key, value, { EX });
  }

  del(key: string) {
    return this.client.del(key);
  }

  exists(key: string) {
    return this.client.exists(key);
  }

  ttl(key: string) {
    return this.client.ttl(key);
  }

  incr(key: string) {
    return this.client.incr(key);
  }

  decr(key: string) {
    return this.client.decr(key);
  }

  sAdd({ key, value }: { key: string; value: string | string[] }) {
    return this.client.sAdd(key, value);
  }

  sRem({ key, value }: { key: string; value: string | string[] }) {
    return this.client.sRem(key, value);
  }

  sMembers({ key }: { key: string }) {
    return this.client.sMembers(key);
  }

  sCard({ key }: { key: string }) {
    return this.client.sCard(key);
  }
}

export const redis_service_instance = new redis_service();
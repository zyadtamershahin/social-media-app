import { App, cert, initializeApp } from "firebase-admin/app";
import { getMessaging } from "firebase-admin/messaging";
import { readFileSync } from "fs";
import { resolve } from "path";
import { redis_service, redis_service_instance } from "./redis.service";

export class NotficationService {
  private redisService: redis_service;
  private client: App;

  constructor() {
    this.redisService = redis_service_instance;

    const serviceAccountPath = resolve(
      "../../config/c-48-3e0e7-firebase-adminsdk-fbsvc-fae5956cec.json"
    );
    const serviceAccount = JSON.parse(readFileSync(serviceAccountPath, "utf8"));

    this.client = initializeApp({
      credential: cert(serviceAccount),
    });
  }

  key(userId: string) {
    return `user:FCM:${userId}`;
  }

  async addFCM(userId: string, FCMToken: string) {
    return await this.redisService.sAdd({
      key: this.key(userId),
      value: FCMToken,
    });
  }

  async removeFCM(userId: string, FCMToken: string) {
    return await this.redisService.sRem({
      key: this.key(userId),
      value: FCMToken,
    });
  }

  async getFCMs(userId: string) {
    return await this.redisService.sMembers({
      key: this.key(userId),
    });
  }

  async hasFCMs(userId: string) {
    return await this.redisService.sCard({
      key: this.key(userId),
    });
  }

  async removeFCMUser(userId: string) {
    return await this.redisService.del(this.key(userId));
  }

  async sendNotfication({
    token,
    notification,
  }: {
    token: string;
    notification: { title: string; body: string; imageUrl?: string };
  }) {
    return await getMessaging(this.client).send({
      token,
      notification,
    });
  }

  async sendNotfications({
    tokens,
    notification,
  }: {
    tokens: string[];
    notification: { title: string; body: string; imageUrl?: string };
  }) {
    return await Promise.allSettled(
      tokens.map((token) => this.sendNotfication({ token, notification }))
    );
  }
}

export const notficationService = new NotficationService();
import { createReadStream } from "fs";
import { ObjectCannedACL, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { env } from "../../config/env.service";
import { multer_enum } from "../enums/multer.enum";

export class S3Service {
  private client: S3Client;

  constructor() {
    this.client = new S3Client({
      region: env.REGIN,
      credentials: {
        accessKeyId: env.S3_ACCESS_KEY,
        secretAccessKey: env.S3_SECRET_KEY,
      },
    });
  }

  async uploadAsset({
    storageKey = multer_enum.memory_storage,
    Bucket = env.S3_BUKETNAME,
    path = "general",
    ACL = ObjectCannedACL.private,
    file,
    ContentType,
  }: {
    storageKey?: multer_enum;
    Bucket?: string;
    path?: string;
    ACL?: ObjectCannedACL;
    file: Express.Multer.File;
    ContentType?: string;
  }) {
    const key = `socialMedia/${path}/${Math.round(Math.random() * 1e9)}-${file.originalname}`;

    if (!key) {
      throw new Error("Failed to generate unique key for uploaded file");
    }

    const command = new PutObjectCommand({
      Bucket,
      Key: key,
      ACL,
      Body:
        storageKey === multer_enum.memory_storage
          ? file.buffer
          : createReadStream(file.path),
      ContentType: file.mimetype || ContentType,
    });

    await this.client.send(command);

    return key;
  }
}

export const S3_service = new S3Service();
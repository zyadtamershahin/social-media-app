import { createReadStream } from "fs";
import { ObjectCannedACL, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { env } from "../../config/env.service";
import { multer_enum } from "../enums/multer.enum";
import { Upload } from "@aws-sdk/lib-storage";
import { GetObjectCommand, DeleteObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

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
  async uploadLargeAsset({
    storageKey = multer_enum.memory_storage,
    Bucket = env.S3_BUKETNAME,
    path = 'general',
    file,
    ACL = ObjectCannedACL.private,
    ContentType,
    partSize = 5,
  }: {
    storageKey?: multer_enum;
    Bucket?: string;
    path?: string;
    file: Express.Multer.File;
    ACL?: ObjectCannedACL;
    ContentType?: string;
    partSize?: number;
  }) {
    const key = `socialMedia/${path}/${Math.round(Math.random() * 1e9)}-${file.originalname}`;

    const uploadFile = new Upload({
      client: this.client,
      params: {
        Bucket,
        Key: key,
        ACL,
        Body:
          storageKey === multer_enum.memory_storage
            ? file.buffer
            : createReadStream(file.path),
        ContentType: file.mimetype || ContentType,
      },
      partSize: partSize * 1024 * 1024,
    });

    uploadFile.on('httpUploadProgress', (progress) => {
      const percent =
        ((progress.loaded as number) / (progress.total as number)) * 100;
      console.log(`Upload progress: ${percent.toFixed(2)}%`);
    });

    return await uploadFile.done();
    return key;
  }
  async getAsset({
    bucket = env.S3_BUKETNAME,
    key,
  }: {
    bucket?: string;
    key: string;
  }) {
    const command = new GetObjectCommand({
      Bucket: bucket,
      Key: key,
    });
    return await this.client.send(command);
  }
  async deleteAsset({
    bucket = env.S3_BUKETNAME,
    key,
  }: {
    bucket?: string;
    key: string;
  }) {
    const command = new DeleteObjectCommand({
      Bucket: bucket,
      Key: key,
    });
    return await this.client.send(command);
  }
  async createPreSignedUrl({
  Bucket = env.S3_BUKETNAME,
  path = "general",
  Expires = 5,
  contentType,
  originalname,
}: {
  Bucket?: string;
  path?: string;
  Expires?: number;
  contentType?: string;
  originalname?: string;
}): Promise<string> {
  const key = `socialMedia/${path}/${Math.round(Math.random() * 1e9)}-${originalname}`;

  

  const command = new PutObjectCommand({
    Bucket,
    Key: key,
    ContentType: contentType,
  });

  const url = await getSignedUrl(this.client, command, {
    expiresIn: Expires,
  });

  return url;
}


}

export const S3_service = new S3Service();
import { Schema, model, Types } from "mongoose"

export interface IPost {
  content: string
  author: Types.ObjectId
  createdAt?: Date
  updatedAt?: Date
}

const postSchema = new Schema<IPost>(
  {
    content: { type: String, required: true, trim: true },
    author: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
)

export const Post = model<IPost>("Post", postSchema)
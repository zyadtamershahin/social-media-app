import { Schema, model, Types } from "mongoose"

export interface IComment {
  content: string
  post: Types.ObjectId
  author: Types.ObjectId
  createdAt?: Date
  updatedAt?: Date
}

const commentSchema = new Schema<IComment>(
  {
    content: { type: String, required: true, trim: true },
    post: { type: Schema.Types.ObjectId, ref: "Post", required: true },
    author: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
)

export const Comment = model<IComment>("Comment", commentSchema)
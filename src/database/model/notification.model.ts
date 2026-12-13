
import { Schema, model, Types } from "mongoose"

export type NotificationType = "comment" | "like" | "follow"

export interface INotification {
    notification_id: Types.ObjectId
    recipient_id: Types.ObjectId
    sender_id: Types.ObjectId
    type: NotificationType
    target_id: Types.ObjectId
    is_read: boolean
    created_at: Date
}

const notificationSchema = new Schema<INotification>(
    {
        notification_id: {
            type: Schema.Types.ObjectId,
            default: () => new Types.ObjectId(),
            unique: true,
            required: true,
        },
        recipient_id: {
            type: Schema.Types.ObjectId,
            ref: "user",
            required: true,
            index: true,
        },
        sender_id: {
            type: Schema.Types.ObjectId,
            ref: "user",
            required: true,
        },
        type: {
            type: String,
            enum: ["comment", "like", "follow"],
            required: true,
        },
        target_id: {
            type: Schema.Types.ObjectId,
            required: true,
        },
        is_read: {
            type: Boolean,
            default: false,
            required: true,
        },
        created_at: {
            type: Date,
            default: Date.now,
            required: true,
        },
    },
    { versionKey: false }
)

notificationSchema.index({ recipient_id: 1, created_at: -1 })

export const Notification = model<INotification>(
    "Notification",
    notificationSchema
)

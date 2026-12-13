
import { Types } from "mongoose"
import {
    Notification,
    NotificationType,
} from "../../database/model/notification.model"
import { not_Found_error } from "../../common/exception/error.exception"

class notification_service {

    async create_notification(data: {
        recipient_id: string
        sender_id: string
        type: NotificationType
        target_id: string
    }) {
        return Notification.create({
            recipient_id: new Types.ObjectId(data.recipient_id),
            sender_id: new Types.ObjectId(data.sender_id),
            type: data.type,
            target_id: new Types.ObjectId(data.target_id),
            is_read: false,
            created_at: new Date(),
        })
    }

    async get_my_notifications(user_id: string) {
        const notifications = await Notification.find({
            recipient_id: new Types.ObjectId(user_id),
        })
            .populate("sender_id", "name image")
            .sort({ created_at: -1 })

        return { notifications }
    }

    async mark_as_read(user_id: string, notification_id: string) {
        const notification = await Notification.findOneAndUpdate(
            {
                notification_id: new Types.ObjectId(notification_id),
                recipient_id: new Types.ObjectId(user_id),
            },
            { is_read: true },
            { new: true }
        )

        if (!notification) {
            throw new not_Found_error("notification not found")
        }

        return { notification }
    }

    async mark_all_as_read(user_id: string) {
        const result = await Notification.updateMany(
            {
                recipient_id: new Types.ObjectId(user_id),
                is_read: false,
            },
            { is_read: true }
        )

        return {
            message: "all notifications marked as read",
            modified_count: result.modifiedCount,
        }
    }
}

const notification_service_instance = new notification_service()

export default notification_service_instance

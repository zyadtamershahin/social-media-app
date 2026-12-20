import mongoose, { Schema } from "mongoose";
import { IFriendRequest } from "../../common/interface/freind_request.interface";
import { FriendRequestStatus } from "../../common/enums/freind_request.enum";

const friendRequestSchema = new Schema<IFriendRequest>(
  {
    senderId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    receiverId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    status: {
      type: String,
      enum: Object.values(FriendRequestStatus),
      default: FriendRequestStatus.PENDING,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
    
  },
  { timestamps: true }
);

export const FriendRequest = mongoose.model<IFriendRequest>(
  "FriendRequest",
  friendRequestSchema
);
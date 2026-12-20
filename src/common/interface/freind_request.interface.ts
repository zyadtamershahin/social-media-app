import { Types } from "mongoose";
import { FriendRequestStatus } from "../enums/freind_request.enum";

export interface IFriendRequest {
  _id?: Types.ObjectId | string;
  senderId: Types.ObjectId;
  receiverId: Types.ObjectId;
  status: FriendRequestStatus;
  createdAt?: Date;
  updatedAt?: Date;
  isDeleted?: boolean;
}
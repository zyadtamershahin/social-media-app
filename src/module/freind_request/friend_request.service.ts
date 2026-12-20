
import { IUser } from "../../common/interface/user.interface";
import { loginDto } from "./dto/auth.dto";
import { DataBaseRepository } from "../../database/repository/dataBase.repository";
import { UserModel } from "../../database/model/user.model"
import { bad_Request_error, not_Found_error } from "../../common/exception/error.exception";
import { compare } from "bcrypt";
import { compare_hash, genrate_hash } from "../../common/service/encreption.service";
import { generate_token } from "../../common/service/token.service";
import { redis_service_instance, redis_service } from "../../common/service/redis.service";
import { send_email } from "../../common/service/email.service";
import jwt, { JwtPayload } from "jsonwebtoken";
import { jwt as zodJwt } from "zod";
import { Model } from "mongoose";
import { S3_service, S3Service } from "../../common/service/cloud.service";
import { IFriendRequest } from "../../common/interface/freind_request.interface";
import { FriendRequest } from "../../database/model/freind_request.model";
import { FriendRequestStatus } from "../../common/enums/freind_request.enum";
import { Types } from "mongoose";



export class friend_request_service {
    private friend_request_repo: DataBaseRepository<IFriendRequest>
    private user_model: Model<IUser>
    constructor() {
        this.friend_request_repo = new DataBaseRepository<IFriendRequest>(FriendRequest)
        this.user_model = this.user_model = UserModel
    }

    async send_friend_request(params: { receiverId: string }, senderId: string) {
        let existed_user = await this.friend_request_repo.findOne({ filter: { _id: params.receiverId } })
        if (!existed_user) {
            throw new not_Found_error("receiver user not found")
        }
        if (senderId === params.receiverId) {
            throw new bad_Request_error("you can not send friend request to yourself")
        }
        let existed_friend_request = await this.friend_request_repo.findOne({ filter: { senderId, receiverId: params.receiverId, status: FriendRequestStatus.PENDING } })
        if (existed_friend_request) {
            throw new bad_Request_error("friend request already sent")
        }
        let friend_request = await this.friend_request_repo.create({ senderId, receiverId: params.receiverId, status: FriendRequestStatus.PENDING })
        if (friend_request) {
            let receiver_user = await this.user_model.findOne({ _id: params.receiverId })
        } else {
            throw new bad_Request_error("friend request not sent")
        }

        return friend_request;
    }
    async get_friend_requests(userId: string) {
        let friend_requests = await this.friend_request_repo.findAll({ filter: { receiverId: userId, isDeleted: false } })
        if (!friend_requests || friend_requests.length === 0) {
            throw new not_Found_error("no friend requests found")
        }
        return friend_requests;
    }
    async accept_friend_request(requestId: string, userId: string) {
        let friend_request = await this.friend_request_repo.findOne({ filter: { _id: requestId, receiverId: userId, status: FriendRequestStatus.PENDING } })
        if (!friend_request) {
            throw new not_Found_error("friend request not found")
        }
        let sender_data = await this.user_model.findById(friend_request.senderId)
        let receiver_data = await this.user_model.findById(friend_request.receiverId)
        if (!sender_data || !receiver_data) {
            throw new not_Found_error("sender or receiver user not found")
        }
        friend_request.status = FriendRequestStatus.ACCEPTED
        friend_request.isDeleted = true
        friend_request.save()
        sender_data.friendRequests?.push(new Types.ObjectId(friend_request.receiverId))
        receiver_data.friendRequests?.push(new Types.ObjectId(friend_request.senderId))
        sender_data.save()
        receiver_data.save()
        return { message: "friend request accepted" }
    }
    async cancel_friend_request(requestId: string, userId: string) {
        let friend_request = await this.friend_request_repo.findOne({ filter: { _id: requestId, receiverId: userId, status: FriendRequestStatus.PENDING } })
        if (!friend_request) {
            throw new not_Found_error("you have no friend request from this user or friend request already accepted")
        }
        friend_request.status = FriendRequestStatus.REJECTED
        friend_request.isDeleted = true
        friend_request.save()
        return { message: "friend request canceled" }
    }
}


const freind_request_service_instance = new friend_request_service()
export default freind_request_service_instance
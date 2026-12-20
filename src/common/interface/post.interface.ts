import { Types } from "mongoose"
import { ReactionEnum } from "../enums/reaction.enum"
import { PostPrivacyEnum } from "../enums/privacy.enum"




export interface IReaction {
    createdAt: Date,
    updatedAt: Date,
    createdBy: Types.ObjectId
    reaction: ReactionEnum
}

export interface IPost {
    content: String,
    createdBy: Types.ObjectId,
    attachments: String[],
    mentions: Types.ObjectId[],
    tags: String[],
    createdAt: Date
    reactions: IReaction[],
    privacy: PostPrivacyEnum,
    updatedAt: Date,
    _id?: Types.ObjectId,
    sharedBy: Types.ObjectId[],
    allowShare: boolean,
    allowComment: boolean,
    allowReactions: boolean,
    isDeleted?: boolean
}
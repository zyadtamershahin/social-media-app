import { Schema, model, Types } from "mongoose";
import { IPost, IReaction } from "../../common/interface/post.interface";
import { ReactionEnum } from "../../common/enums/reaction.enum";
import { PostPrivacyEnum } from "../../common/enums/privacy.enum";

const reactionSchema = new Schema<IReaction>(
    {
        createdBy: { type: Types.ObjectId, ref: "User", required: true },
        reaction: {
            type: String,
            enum: Object.values(ReactionEnum),
            required: true,
        },
    },
    { timestamps: true }
);

const postSchema = new Schema<IPost>(
    {
        content: { type: String, required: true },
        createdBy: { type: Types.ObjectId, ref: "User", required: true },
        attachments: { type: [String], default: [] },
        mentions: { type: [Types.ObjectId], ref: "User", default: [] },
        tags: { type: [String], default: [] },
        reactions: { type: [reactionSchema], default: [] },
        privacy: {
            type: String,
            enum: Object.values(PostPrivacyEnum),
            default: PostPrivacyEnum.public,
        },
        sharedBy: { type: [Types.ObjectId], ref: "User", default: [] },
        allowShare: { type: Boolean, default: true },
        allowComment: { type: Boolean, default: true },
        allowReactions: { type: Boolean, default: true },
        isDeleted: { type: Boolean, default: false },
    },
    { timestamps: true }
);

export const postModel = model<IPost>("Post", postSchema);
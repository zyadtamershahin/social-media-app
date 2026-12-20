import { Model } from "mongoose";
import { IPost } from "../../common/interface/post.interface";
import { bad_Request_error } from "../../common/exception/error.exception";
import { postModel } from "../../database/model/post.model";

export class PostService {
    createPost(content: string, createdAt: any, privacy: string, allowShare: boolean) {
        throw new Error("Method not implemented.");
    }
    private postModel: Model<IPost>;

    constructor() {
        this.postModel = postModel;
    }

    async getOnePost(postId: string) {
        let postData = await this.postModel.findById(postId);
        if (!postData) {
            throw new bad_Request_error("post not found");
        }
        return postData;
    }
}

export const postService = new PostService();

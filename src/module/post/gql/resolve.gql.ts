import { decodeToken } from "../../../common/service/token.service";
import { graphqlValidation } from "../../../common/service/validation.service";
import { postService } from "../post.service";
import { create_post_schema } from "../post.validattion";

export class Postresolver {
    constructor() {}

    getAllPosts = async (parent: unknown, args: { postId: string }) => {
        const { postId } = args;
        const data = await postService.getOnePost(postId);
        return data;
    };

    createPost = async (
        parent: unknown,
        args: { content: string; createdBy: string; privacy: string; allowShare: boolean },
        ctx: any
    ) => {
        const parsedArgs = {
            ...args,
            privace: Number(args.privacy),
        };
        const value = await graphqlValidation(create_post_schema, parsedArgs, ctx);
        const { content, createdBy, privacy, allowShare } = args;
        const data = await postService.createPost(content, createdBy, privacy, allowShare);
        return data;
    };
}

export const postResolver = new Postresolver();
import { GraphQLBoolean, GraphQLEnumType, GraphQLString } from "graphql";
import { PostPrivacyEnum } from "../../../common/enums/privacy.enum";
import { postService } from "../post.service";
import { create_post_args } from "./args.gql";
import { postResolver } from "../gql/resolve.gql";

export class PostGql {
    registerQuery(): import("graphql").ThunkObjMap<import("graphql").GraphQLFieldConfig<any, any, any>> {
        throw new Error("Method not implemented.");
    }
    constructor() {}

    getAllPosts = async (parent: unknown, args: { postId: string }, con: unknown) => {
        let { postId } = args;
        let data = await postService.getOnePost(postId);
        return data;
    };

    registerMutation() {
        return {
            createPost: {
                type: GraphQLString,
                args:create_post_args,
                resolve: postResolver.createPost,
            }
        };
    }
}

export const postGQL = new PostGql();
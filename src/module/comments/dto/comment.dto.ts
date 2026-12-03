import z from "zod";
import { object_id } from "../../post/dto/post.dto";

export const create_comment_schema = {
    params: z.object({
        postId: object_id,
    }),
    body: z.object({
        content: z.string().trim().min(1).max(2000),
    })
}

export const post_comments_schema = {
    params: z.object({
        postId: object_id,
    })
}

export const comment_id_schema = {
    params: z.object({
        id: object_id,
    })
}

export const update_comment_schema = {
    params: z.object({
        id: object_id,
    }),
    body: z.object({
        content: z.string().trim().min(1).max(2000),
    })
}

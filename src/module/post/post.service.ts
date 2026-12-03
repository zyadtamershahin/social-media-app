import { Types } from "mongoose";
import { DataBaseRepository } from "../../database/repository/dataBase.repository";
import { IPost, Post } from "../../database/model/post.model";
import { IComment, Comment } from "../../database/model/comment.model";
import { forbidden_error, not_Found_error } from "../../common/exception/error.exception";


export class post_service {
    private post_repository: DataBaseRepository<IPost>
    private comment_repository: DataBaseRepository<IComment>

    constructor() {
        this.post_repository = new DataBaseRepository<IPost>(Post)
        this.comment_repository = new DataBaseRepository<IComment>(Comment)
    }

    async create_post(user_id: string, data: { content: string }) {
        let post = await this.post_repository.create({
            content: data.content,
            author: new Types.ObjectId(user_id),
        })
        return { message: "post created", post }
    }


    async get_my_posts(user_id: string) {
        let posts = await this.post_repository
            .findAll({ filter: { author: new Types.ObjectId(user_id) } })
            .sort({ createdAt: -1 })
        return { message: "posts found", posts }
    }

    async get_post_by_id(id: string) {
        let post = await this.post_repository.findById(id)
        if (!post) {
            throw new not_Found_error("post not found")
        }
        return { message: "post found", post }
    }

    // only the post owner can update
    async update_post(user_id: string, id: string, data: { content: string }) {
        let post = await this.post_repository.findById(id)
        if (!post) {
            throw new not_Found_error("post not found")
        }
        if (String(post.author) !== user_id) {
            throw new forbidden_error("you can only update your own post")
        }
        post.content = data.content
        await post.save()
        return { message: "post updated", post }
    }

    async delete_post(user_id: string, id: string) {
        let post = await this.post_repository.findById(id)
        if (!post) {
            throw new not_Found_error("post not found")
        }
        if (String(post.author) !== user_id) {
            throw new forbidden_error("you can only delete your own post")
        }
        await this.comment_repository.deleteMany({ post: post._id })
        await post.deleteOne()
        return { message: "post deleted" }
    }
}

const post_service_instance = new post_service()
export default post_service_instance

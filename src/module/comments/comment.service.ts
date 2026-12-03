import { Types } from "mongoose";
import { DataBaseRepository } from "../../database/repository/dataBase.repository";
import { IComment, Comment } from "../../database/model/comment.model";
import { IPost, Post } from "../../database/model/post.model";
import { forbidden_error, not_Found_error } from "../../common/exception/error.exception";


export class comment_service {
    private comment_repository: DataBaseRepository<IComment>
    private post_repository: DataBaseRepository<IPost>

    constructor() {
        this.comment_repository = new DataBaseRepository<IComment>(Comment)
        this.post_repository = new DataBaseRepository<IPost>(Post)
    }

    async create_comment(user_id: string, post_id: string, data: { content: string }) {
        let post = await this.post_repository.findById(post_id)
        if (!post) {
            throw new not_Found_error("post not found")
        }
        let comment = await this.comment_repository.create({
            content: data.content,
            post: post._id,
            author: new Types.ObjectId(user_id),
        })
        return { message: "comment created", comment }
    }

    async get_post_comments(post_id: string) {
        let post = await this.post_repository.findById(post_id)
        if (!post) {
            throw new not_Found_error("post not found")
        }
        let comments = await this.comment_repository
            .findAll({ filter: { post: post._id } })
            .sort({ createdAt: -1 })
        return { message: "comments found", comments }
    }

    async get_comment_by_id(id: string) {
        let comment = await this.comment_repository.findById(id)
        if (!comment) {
            throw new not_Found_error("comment not found")
        }
        return { message: "comment found", comment }
    }

    async update_comment(user_id: string, id: string, data: { content: string }) {
        let comment = await this.comment_repository.findById(id)
        if (!comment) {
            throw new not_Found_error("comment not found")
        }
        if (String(comment.author) !== user_id) {
            throw new forbidden_error("you can only update your own comment")
        }
        comment.content = data.content
        await comment.save()
        return { message: "comment updated", comment }
    }

    async delete_comment(user_id: string, id: string) {
        let comment = await this.comment_repository.findById(id)
        if (!comment) {
            throw new not_Found_error("comment not found")
        }
        let post = await this.post_repository.findById(String(comment.post))
        let is_comment_owner = String(comment.author) === user_id
        let is_post_owner = !!post && String(post.author) === user_id
        if (!is_comment_owner && !is_post_owner) {
            throw new forbidden_error("only the comment owner or the post owner can delete this comment")
        }
        await comment.deleteOne()
        return { message: "comment deleted" }
    }
}

const comment_service_instance = new comment_service()
export default comment_service_instance

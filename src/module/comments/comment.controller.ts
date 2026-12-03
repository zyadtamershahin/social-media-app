import { Router } from "express";
import type { Response } from "express";
import comment_service_instance from "./comment.service";
import { validation } from "../../common/service/validation.service";
import { create_comment_schema, post_comments_schema, comment_id_schema, update_comment_schema } from "./dto/comment.dto";
import { success_response } from "../../common/exception/success.response";
import { IReq } from "../../common/interface/IReq.interface";
import { auth } from "../../common/middleware/auth.middleware";


const router = Router()

router.post("/posts/:postId/comments", auth, validation(create_comment_schema), async (req: IReq, res: Response): Promise<void> => {
    let data = await comment_service_instance.create_comment(req.userId as string, req.params.postId as string, req.body)
    success_response({ res, message: "comment created", status: 201, data })
})

router.get("/posts/:postId/comments", auth, validation(post_comments_schema), async (req: IReq, res: Response): Promise<void> => {
    let data = await comment_service_instance.get_post_comments(req.params.postId as string)
    success_response({ res, message: "done", data })
})

// a single comment
router.get("/comments/:id", auth, validation(comment_id_schema), async (req: IReq, res: Response): Promise<void> => {
    let data = await comment_service_instance.get_comment_by_id(req.params.id as string)
    success_response({ res, message: "done", data })
})

router.patch("/comments/:id", auth, validation(update_comment_schema), async (req: IReq, res: Response): Promise<void> => {
    let data = await comment_service_instance.update_comment(req.userId as string, req.params.id as string, req.body)
    success_response({ res, message: "comment updated", data })
})

router.delete("/comments/:id", auth, validation(comment_id_schema), async (req: IReq, res: Response): Promise<void> => {
    let data = await comment_service_instance.delete_comment(req.userId as string, req.params.id as string)
    success_response({ res, message: "comment deleted", data })
})


export default router

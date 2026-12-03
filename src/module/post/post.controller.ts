import { Router } from "express";
import type { Response } from "express";
import post_service_instance from "./post.service";
import { validation } from "../../common/service/validation.service";
import { create_post_schema, post_id_schema, update_post_schema } from "./dto/post.dto";
import { success_response } from "../../common/exception/success.response";
import { IReq } from "../../common/interface/IReq.interface";
import { auth } from "../../common/middleware/auth.middleware";


const router = Router()

// every post endpoint needs a logged-in user
router.use(auth)

router.post("/", validation(create_post_schema), async (req: IReq, res: Response): Promise<void> => {
    let data = await post_service_instance.create_post(req.userId as string, req.body)
    success_response({ res, message: "post created", status: 201, data })
})

router.get("/", async (req: IReq, res: Response): Promise<void> => {
    let data = await post_service_instance.get_my_posts(req.userId as string)
    success_response({ res, message: "done", data })
})

router.get("/:id", validation(post_id_schema), async (req: IReq, res: Response): Promise<void> => {
    let data = await post_service_instance.get_post_by_id(req.params.id as string)
    success_response({ res, message: "done", data })
})

router.patch("/:id", validation(update_post_schema), async (req: IReq, res: Response): Promise<void> => {
    let data = await post_service_instance.update_post(req.userId as string, req.params.id as string, req.body)
    success_response({ res, message: "post updated", data })
})

router.delete("/:id", validation(post_id_schema), async (req: IReq, res: Response): Promise<void> => {
    let data = await post_service_instance.delete_post(req.userId as string, req.params.id as string)
    success_response({ res, message: "post deleted", data })
})


export default router

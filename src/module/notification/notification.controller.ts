
import { Router, Response } from "express"
import { IReq } from "../../common/interface/IReq.interface"
import { auth } from "../../common/middleware/auth.middleware"
import { success_response } from "../../common/exception/success.response"
import { validation } from "../../common/service/validation.service"
import { notification_id_schema } from "./notification.dto"
import notification_service_instance from "./notification.service"

const router = Router()

router.use(auth)

router.get("/", async (req: IReq, res: Response): Promise<void> => {
    const data = await notification_service_instance.get_my_notifications(
        req.userId as string
    )

    success_response({
        res,
        message: "notifications found",
        data
    })
})

router.patch("/read-all", async (req: IReq, res: Response): Promise<void> => {
    const data = await notification_service_instance.mark_all_as_read(
        req.userId as string
    )

    success_response({
        res,
        message: "notifications updated",
        data
    })
})

router.patch(
    "/:id/read",
    validation(notification_id_schema),
    async (req: IReq, res: Response): Promise<void> => {
        const data = await notification_service_instance.mark_as_read(
            req.userId as string,
            req.params.id as string
        )

        success_response({
            res,
            message: "notification marked as read",
            data
        })
    }
)

export default router

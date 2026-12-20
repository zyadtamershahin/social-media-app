import {Router} from 'express';
import { Request, Response } from 'express';
import { validation } from '../../common/service/validation.service';
import { signup_schema,login_schema } from '../auth/dto/auth.dto';
import { success_response } from '../../common/exception/success.response';
import { IReq } from '../../common/interface/IReq.interface';
import { auth } from '../../common/middleware/auth.middleware';
import frend_request_service_instance from './friend_request.service';
import { upload } from '../../common/service/multer.service';
import { multer_enum } from '../../common/enums/multer.enum';

const router = Router()

router.post('/send-friend-request/:receiverId', auth, async (req: IReq, res: Response) => {
    let data = await frend_request_service_instance.send_friend_request({ receiverId: req.params.receiverId as string }, req.userId as string);
    success_response({ res, message: "friend request sent successfully", data });
});

router.get("/get-friend-requests", auth, async (req: IReq, res: Response) => {
    let data = await frend_request_service_instance.get_friend_requests(req.userId as string);
    success_response({ res, message: "friend requests fetched successfully", data });
})

router.put("/accept-friend-request/:requestId", auth, async (req: IReq, res: Response) => {
    let data = await frend_request_service_instance.accept_friend_request(req.params.requestId as string, req.userId as string);
    success_response({ res, message: "friend request accepted successfully", data });
});

router.put("/cancel-friend-request/:requestId", auth, async (req: IReq, res: Response) => {
    let data = await frend_request_service_instance.cancel_friend_request(req.params.requestId as string, req.userId as string);
    success_response({ res, message: "friend request canceled successfully", data });
})

export default router
import express from "express"
import auth_router from "./module/auth/auth.controller"
import post_router from "./module/post/post.controller"
import comment_router from "./module/comments/comment.controller"
import { gloabal_handling_error } from "./common/handlingerror";
import { Applecation_error, not_Found_error } from "./common/exception/error.exception";
import { success_response } from "./common/exception/success.response"
import cors from "cors"
import { rateLimit } from 'express-rate-limit'
import { env } from "./config/env.service";
import { database_connection } from "./database/connection";
import { redis_service_instance } from "./common/service/redis.service";
import { Request, Response } from 'express';
import { S3_service } from "./common/service/cloud.service";
import {promisify} from 'util'
import {pipeline} from 'stream'
import notification_router from "./module/notification/notification.controller"
import { notficationService } from "./common/service/notification.service";
import { createHandler } from "graphql-http/lib/use/express";
import { schema } from "./module/gql/schema.gql"; 
import { auth } from "./common/middleware/auth.middleware";


const S3GetFile = promisify(pipeline)
const app = express();

const limit = rateLimit({
    windowMs: 10 * 60 * 1000,
    limit: 200,
    message: "Too many requests "
})


app.use(express.json())
database_connection()
redis_service_instance.connect()


app.use(cors({
    origin: "*"
}))

app.all("/graphql",auth,createHandler({schema, context: (req)=>({req})}))
app.use("/auth", auth_router)
app.use("/posts", post_router)
app.use("/", comment_router)
app.use("/notifications", notification_router)
app.get("/uploads/*path", async (req: Request, res: Response) => {
    try{
        let { path } = req.params as { path: string[] }
    let key = path.join("/")
    let { Body, ContentType } = await  S3_service.getAsset({ key: key })
    S3GetFile(Body as NodeJS.ReadableStream, res)
    
    
    }catch(err){
        throw new not_Found_error("file not found")
    }


})

app.get("/", (req: express.Request, res: express.Response, next: express.NextFunction) => {
    success_response({ res, message: "Server is running", data: "test" })
})

app.use(gloabal_handling_error)


app.post("/send notification",(req: express.Request, res: express.Response, next: express.NextFunction) => {
 let {token} = req.body
    notficationService.sendNotfication({
    token,
    notification: {title: "test", body: "test"}
})
})



app.listen(env.port, () => {
    console.log(`Server is running on port ${env.port}`)
})
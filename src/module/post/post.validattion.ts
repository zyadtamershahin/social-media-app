import z from "zod"



export const create_post_schema =z.object({
    content: z.string().email,
    createdBy: z.string().min(24),
    privace:z.number(),
    allowShare:z.boolean().optional()

})

import z from "zod";

export const object_id = z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid id")

export const create_post_schema = {
    body: z.object({
        content: z.string().trim().min(1).max(5000),
    })
}

export const post_id_schema = {
    params: z.object({
        id: object_id,
    })
}

export const update_post_schema = {
    params: z.object({
        id: object_id,
    }),
    body: z.object({
        content: z.string().trim().min(1).max(5000),
    })
}

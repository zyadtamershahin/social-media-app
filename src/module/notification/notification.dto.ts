
import z from "zod";

const object_id = z.string().regex(
    /^[0-9a-fA-F]{24}$/,
    "Invalid id"
);

export const notification_id_schema = {
    params: z.object({
        id: object_id,
    }),
};

import { GraphQLBoolean, GraphQLEnumType, GraphQLString } from "graphql";
import { PostPrivacyEnum } from "../../../common/enums/privacy.enum";




export const create_post_args = {
    content: { type: GraphQLString },
    createdBy: { type: GraphQLString },
    privacy: {
        type: new GraphQLEnumType({
            name: "PrivacyEnum",
            values: {
                PUBLIC: { value: PostPrivacyEnum.public },
                PRIVATE: { value: PostPrivacyEnum.onlyMe },
                FRIENDS: { value: PostPrivacyEnum.friends }
            }
        })
    },
    allowShare: { type: GraphQLBoolean }
};
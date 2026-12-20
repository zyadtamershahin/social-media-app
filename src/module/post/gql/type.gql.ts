import { GraphQLID, GraphQLInt, GraphQLList, GraphQLObjectType, GraphQLString } from "graphql";

export const getAllPostsType = new GraphQLObjectType({
    name: "GetAllPosts",
    fields: {
        _id: { type: GraphQLID },
        content: { type: GraphQLString },
        createdBy: { type: GraphQLID },
        attachments: { type: new GraphQLList(GraphQLString) },
        createdAt: { type: GraphQLString },
        updatedAt: { type: GraphQLString },
        privacy: { type: GraphQLInt },
    },
});
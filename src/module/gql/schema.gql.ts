import { GraphQLEnumType, GraphQLInt, GraphQLNonNull, GraphQLObjectType, GraphQLSchema, GraphQLString } from "graphql";
import { role_enum } from "../../common/enums/role.enum"
import { authGQL } from "../auth/gql/auth.gql";
import { postGQL } from "../post/gql/post.gql"


const query = new GraphQLObjectType({
    name: "ROOT_QUERY",
    description: "test desc",
    fields: { ...authGQL.registerQuery() , ...postGQL.registerQuery() }
})

const mutation = new GraphQLObjectType({
    name: "ROOT_Mutation",
    description: "test desc",
    fields: { ...postGQL.registerMutation()  }
})

export const schema = new GraphQLSchema({
    query,
    mutation
})

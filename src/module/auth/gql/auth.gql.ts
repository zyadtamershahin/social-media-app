import { GraphQLNonNull, GraphQLObjectType, GraphQLString } from "graphql";
import { role_enum } from "../../../common/enums/role.enum";
 

const AuthUserType = new GraphQLObjectType({
    name: "AuthUserType",
    fields: {
        _id: { type: GraphQLString },
        email: { type: new GraphQLNonNull(GraphQLString) },
        role: { type: GraphQLString },
    },
});

class AuthGQL {
    registerQuery() {
        return {
            me: {
                type: AuthUserType,
                args: {
                    token: { type: new GraphQLNonNull(GraphQLString) },
                },
                resolve: async (_parent: unknown, args: { token: string }) => {
                    return {
                        _id: "1",
                        email: "user@example.com",
                        role: role_enum.user,
                    };
                },
            },
        };
    }

    registerMutation() {
        return {
            login: {
                type: GraphQLString,
                args: {
                    email: { type: new GraphQLNonNull(GraphQLString) },
                    password: { type: new GraphQLNonNull(GraphQLString) },
                },
                resolve: async (
                    _parent: unknown,
                    args: { email: string; password: string }
                ) => {
                    // Replace with authService login + JWT generation
                    return "jwt-token";
                },
            },
        };
    }
}

export const authGQL = new AuthGQL();
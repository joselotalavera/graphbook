import { ApolloServer } from "@apollo/server";
// import { expressMiddleware } from '@as-integrations/express5';
// import express from 'express';
// do this on the server app
import { makeExecutableSchema } from "@graphql-tools/schema";

import Resolvers from "./resolvers";
import Schema from "./schema";

// const executableSchema = makeExecutableSchema({
//  typeDefs: Schema,
//  resolvers: Resolvers
// });

// const server = new ApolloServer({
//     schema: executableSchema,
//     context: ({ req }) => req
// })

// export default server;

export default (utils) => {
  const server = new ApolloServer({
    typeDefs: Schema,
    resolvers: Resolvers.call(utils),
    context: ({ req }) => req,
  });
  return server;
};

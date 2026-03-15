import { inferAsyncReturnType } from "@trpc/server";
import * as trpcExpress from "@trpc/server/adapters/express";

export const createContext = ({
  req,
  res,
}: trpcExpress.CreateExpressContextOptions) => {
  // We can extract the auth token from headers here if we were doing server-side auth validation
  // But since we use Supabase RLS, the client passes the token directly to Supabase
  return {
    req,
    res,
  };
};

export type Context = inferAsyncReturnType<typeof createContext>;

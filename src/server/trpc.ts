import { initTRPC, TRPCError } from "@trpc/server";
import { Context } from "./context";
import { createClient } from "@supabase/supabase-js";

const t = initTRPC.context<Context>().create();

export const router = t.router;
export const publicProcedure = t.procedure;

// Middleware to ensure user is authenticated
const isAuthed = t.middleware(async ({ ctx, next }) => {
  const authHeader = ctx.req.headers.authorization;
  if (!authHeader) {
    throw new TRPCError({ code: "UNAUTHORIZED" });
  }

  const supabaseUrl = process.env.VITE_SUPABASE_URL || "https://placeholder.supabase.co";
  const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY || "placeholder";

  if (!supabaseUrl || !supabaseKey) {
    throw new TRPCError({
      code: "INTERNAL_SERVER_ERROR",
      message: "Supabase not configured",
    });
  }

  const supabase = createClient(supabaseUrl, supabaseKey);
  const token = authHeader.replace("Bearer ", "");

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser(token);

  if (error || !user) {
    throw new TRPCError({ code: "UNAUTHORIZED" });
  }

  return next({
    ctx: {
      ...ctx,
      user,
      supabase,
    },
  });
});

export const protectedProcedure = t.procedure.use(isAuthed);

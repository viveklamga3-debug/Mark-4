import { z } from "zod";
import { router, protectedProcedure, publicProcedure } from "../trpc";

export const profileRouter = router({
  get: protectedProcedure.query(async ({ ctx }) => {
    const { data, error } = await ctx.supabase
      .from("profiles")
      .select("*")
      .eq("id", ctx.user.id)
      .single();
    if (error) throw new Error(error.message);
    return data;
  }),
  update: protectedProcedure
    .input(
      z.object({
        name: z.string().optional(),
        logo_url: z.string().optional(),
        brand_color: z.string().optional(),
        portal_slug: z.string().optional(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const { data, error } = await ctx.supabase
        .from("profiles")
        .update(input)
        .eq("id", ctx.user.id)
        .select()
        .single();
      if (error) throw new Error(error.message);
      return data;
    }),
});

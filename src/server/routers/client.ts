import { z } from "zod";
import { router, protectedProcedure } from "../trpc";

export const clientRouter = router({
  list: protectedProcedure.query(async ({ ctx }) => {
    const { data, error } = await ctx.supabase
      .from("clients")
      .select("*")
      .eq("freelancer_id", ctx.user.id);
    if (error) throw new Error(error.message);
    return data;
  }),
  get: protectedProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      const { data, error } = await ctx.supabase
        .from("clients")
        .select("*")
        .eq("id", input.id)
        .eq("freelancer_id", ctx.user.id)
        .single();
      if (error) throw new Error(error.message);
      return data;
    }),
  create: protectedProcedure
    .input(
      z.object({
        name: z.string(),
        email: z.string().email(),
        company: z.string().optional(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const { data, error } = await ctx.supabase
        .from("clients")
        .insert({ ...input, freelancer_id: ctx.user.id })
        .select()
        .single();
      if (error) throw new Error(error.message);
      return data;
    }),
});

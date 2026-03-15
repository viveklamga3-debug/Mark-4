import { z } from "zod";
import { router, protectedProcedure } from "../trpc";

export const updateRouter = router({
  list: protectedProcedure
    .input(z.object({ project_id: z.string() }))
    .query(async ({ ctx, input }) => {
      const { data, error } = await ctx.supabase
        .from("updates")
        .select("*")
        .eq("project_id", input.project_id)
        .order("created_at", { ascending: false });
      if (error) throw new Error(error.message);
      return data;
    }),
  create: protectedProcedure
    .input(
      z.object({
        project_id: z.string(),
        title: z.string(),
        body: z.string(),
        type: z.enum(["update", "milestone", "note"]),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const { data, error } = await ctx.supabase
        .from("updates")
        .insert(input)
        .select()
        .single();
      if (error) throw new Error(error.message);
      return data;
    }),
});

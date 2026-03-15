import { z } from "zod";
import { router, protectedProcedure, publicProcedure } from "../trpc";
import { createClient } from "@supabase/supabase-js";

export const projectRouter = router({
  list: protectedProcedure.query(async ({ ctx }) => {
    const { data, error } = await ctx.supabase
      .from("projects")
      .select("*, clients(*)")
      .eq("freelancer_id", ctx.user.id);
    if (error) throw new Error(error.message);
    return data;
  }),
  get: protectedProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      const { data, error } = await ctx.supabase
        .from("projects")
        .select("*, clients(*)")
        .eq("id", input.id)
        .eq("freelancer_id", ctx.user.id)
        .single();
      if (error) throw new Error(error.message);
      return data;
    }),
  create: protectedProcedure
    .input(
      z.object({
        client_id: z.string(),
        title: z.string(),
        status: z.enum(["active", "completed", "archived"]),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const share_token = Math.random().toString(36).substring(2, 15);
      const { data, error } = await ctx.supabase
        .from("projects")
        .insert({ ...input, freelancer_id: ctx.user.id, share_token })
        .select()
        .single();
      if (error) throw new Error(error.message);
      return data;
    }),
  getByShareToken: publicProcedure
    .input(z.object({ token: z.string() }))
    .query(async ({ input }) => {
      const supabaseUrl = process.env.VITE_SUPABASE_URL || "https://placeholder.supabase.co";
      const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY || "placeholder";
      const supabase = createClient(supabaseUrl, supabaseKey);

      const { data, error } = await supabase
        .from("projects")
        .select("*, profiles(*), clients(*), files(*), invoices(*), updates(*)")
        .eq("share_token", input.token)
        .single();
      if (error) throw new Error(error.message);
      return data;
    }),
});

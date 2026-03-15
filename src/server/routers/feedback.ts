import { z } from "zod";
import { router, protectedProcedure, publicProcedure } from "../trpc";
import { createClient } from "@supabase/supabase-js";

export const feedbackRouter = router({
  list: protectedProcedure
    .input(z.object({ project_id: z.string() }))
    .query(async ({ ctx, input }) => {
      const { data, error } = await ctx.supabase
        .from("feedback")
        .select("*")
        .eq("project_id", input.project_id)
        .order("created_at", { ascending: false });
      if (error) throw new Error(error.message);
      return data;
    }),
  create: publicProcedure
    .input(
      z.object({
        project_id: z.string(),
        file_id: z.string().optional(),
        client_name: z.string(),
        body: z.string(),
      }),
    )
    .mutation(async ({ input }) => {
      const supabaseUrl = process.env.VITE_SUPABASE_URL || "https://placeholder.supabase.co";
      const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY || "placeholder";
      const supabase = createClient(supabaseUrl, supabaseKey);

      const { data, error } = await supabase
        .from("feedback")
        .insert({ ...input, approved: false })
        .select()
        .single();
      if (error) throw new Error(error.message);
      return data;
    }),
});

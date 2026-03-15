import { z } from "zod";
import { router, protectedProcedure } from "../trpc";

export const fileRouter = router({
  list: protectedProcedure
    .input(z.object({ project_id: z.string() }))
    .query(async ({ ctx, input }) => {
      const { data, error } = await ctx.supabase
        .from("files")
        .select("*")
        .eq("project_id", input.project_id);
      if (error) throw new Error(error.message);
      return data;
    }),
  getUploadUrl: protectedProcedure
    .input(
      z.object({
        project_id: z.string(),
        name: z.string(),
        size_bytes: z.number(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      // Check quota (5GB)
      const { data: profile } = await ctx.supabase
        .from("profiles")
        .select("storage_used")
        .eq("id", ctx.user.id)
        .single();

      const quota = 5 * 1024 * 1024 * 1024; // 5GB
      if ((profile?.storage_used || 0) + input.size_bytes > quota) {
        throw new Error("Storage quota exceeded");
      }

      const storage_path = `${ctx.user.id}/${input.project_id}/${Date.now()}_${input.name}`;

      const { data, error } = await ctx.supabase.storage
        .from("files")
        .createSignedUploadUrl(storage_path);

      if (error) throw new Error(error.message);

      // Save file record
      await ctx.supabase.from("files").insert({
        project_id: input.project_id,
        name: input.name,
        storage_path,
        size_bytes: input.size_bytes,
        download_count: 0,
      });

      // Update storage used
      await ctx.supabase
        .from("profiles")
        .update({
          storage_used: (profile?.storage_used || 0) + input.size_bytes,
        })
        .eq("id", ctx.user.id);

      return data;
    }),
});

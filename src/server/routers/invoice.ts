import { z } from "zod";
import { router, protectedProcedure } from "../trpc";

export const invoiceRouter = router({
  list: protectedProcedure
    .input(z.object({ project_id: z.string() }))
    .query(async ({ ctx, input }) => {
      const { data, error } = await ctx.supabase
        .from("invoices")
        .select("*")
        .eq("project_id", input.project_id);
      if (error) throw new Error(error.message);
      return data;
    }),
  create: protectedProcedure
    .input(
      z.object({
        project_id: z.string(),
        invoice_number: z.string(),
        amount: z.number(),
        due_date: z.string(),
        line_items: z.array(
          z.object({
            description: z.string(),
            quantity: z.number(),
            price: z.number(),
          }),
        ),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const { data, error } = await ctx.supabase
        .from("invoices")
        .insert({ ...input, status: "pending" })
        .select()
        .single();
      if (error) throw new Error(error.message);
      return data;
    }),
});

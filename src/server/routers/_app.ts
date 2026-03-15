import { router } from "../trpc";
import { profileRouter } from "./profile";
import { clientRouter } from "./client";
import { projectRouter } from "./project";
import { fileRouter } from "./file";
import { invoiceRouter } from "./invoice";
import { updateRouter } from "./update";
import { feedbackRouter } from "./feedback";
import { notificationRouter } from "./notification";

export const appRouter = router({
  profile: profileRouter,
  client: clientRouter,
  project: projectRouter,
  file: fileRouter,
  invoice: invoiceRouter,
  update: updateRouter,
  feedback: feedbackRouter,
  notification: notificationRouter,
});

export type AppRouter = typeof appRouter;

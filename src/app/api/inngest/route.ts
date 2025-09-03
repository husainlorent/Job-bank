import { inngest } from "@/app/utils/inngest/client";
import { handleJobExpiration } from "@/app/utils/inngest/function";
import { serve } from "inngest/next";

export const { GET, POST, PUT } = serve({
  client: inngest,
  functions: [handleJobExpiration],
});
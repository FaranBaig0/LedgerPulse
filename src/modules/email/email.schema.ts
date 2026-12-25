import { z } from "zod";

export const SubscribeEmailSchema = z.object({
  email: z.string().trim().email("Please provide a valid email address."),
  name: z.string().trim().max(80, "Name is too long.").optional(),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Explicit opt-in consent is required." }),
  }),
});

export type SubscribeEmailInput = z.infer<typeof SubscribeEmailSchema>;

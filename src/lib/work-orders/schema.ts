import { z } from "zod";

export const createWorkOrderSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, "Title must be at least 2 characters")
    .max(80, "Title must be at most 80 characters"),
  description: z
    .string()
    .trim()
    .max(2000, "Description must be at most 2000 characters"),
  priority: z.enum(["Low", "Medium", "High"], {
    required_error: "Priority is required",
  }),
});

export const updateWorkOrderSchema = createWorkOrderSchema.extend({
  status: z.enum(["Open", "In Progress", "Done"], {
    required_error: "Status is required",
  }),
});

export type CreateWorkOrderInput = z.infer<typeof createWorkOrderSchema>;
export type UpdateWorkOrderInput = z.infer<typeof updateWorkOrderSchema>;

export type FieldErrors = Record<string, string>;

export function toFieldErrors(error: z.ZodError): FieldErrors {
  const errors: FieldErrors = {};

  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !errors[key]) {
      errors[key] = issue.message;
    }
  }

  return errors;
}

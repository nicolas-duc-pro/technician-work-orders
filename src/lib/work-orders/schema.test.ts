import { describe, expect, it } from "vitest";
import {
  createWorkOrderSchema,
  toFieldErrors,
  updateWorkOrderSchema,
} from "@/lib/work-orders/schema";

describe("work order schemas", () => {
  it("accepts a valid create payload", () => {
    const result = createWorkOrderSchema.safeParse({
      title: "Fix lobby door",
      description: "Handle is loose.",
      priority: "High",
    });

    expect(result.success).toBe(true);
  });

  it("returns field-level errors for invalid create input", () => {
    const result = createWorkOrderSchema.safeParse({
      title: "x",
      description: "a".repeat(2001),
      priority: "Urgent",
    });

    expect(result.success).toBe(false);

    if (!result.success) {
      const errors = toFieldErrors(result.error);
      expect(errors.title).toBeTruthy();
      expect(errors.description).toBeTruthy();
      expect(errors.priority).toBeTruthy();
    }
  });

  it("requires status on update", () => {
    const result = updateWorkOrderSchema.safeParse({
      title: "Fix lobby door",
      description: "Handle is loose.",
      priority: "High",
    });

    expect(result.success).toBe(false);
  });
});

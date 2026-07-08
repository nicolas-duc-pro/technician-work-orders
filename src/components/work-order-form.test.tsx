import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { WorkOrderForm } from "@/components/work-order-form";

const push = vi.fn();
const refresh = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push, refresh, back: vi.fn() }),
}));

describe("WorkOrderForm", () => {
  it("shows server validation errors after a failed create", async () => {
    const user = userEvent.setup();

    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        json: async () => ({
          message: "Validation failed",
          errors: { title: "Title must be at least 2 characters" },
        }),
      }),
    );

    render(<WorkOrderForm mode="create" />);

    await user.type(screen.getByLabelText("Title"), "x");
    await user.click(screen.getByRole("button", { name: "Create order" }));

    await waitFor(() => {
      expect(screen.getByText("Title must be at least 2 characters")).toBeInTheDocument();
    });

    expect(fetch).toHaveBeenCalledWith(
      "/api/work-orders",
      expect.objectContaining({ method: "POST" }),
    );
  });
});

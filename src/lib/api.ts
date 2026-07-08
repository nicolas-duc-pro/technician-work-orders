import { NextResponse } from "next/server";
import type { FieldErrors } from "@/lib/work-orders/schema";

export function jsonError(
  message: string,
  status = 400,
  errors?: FieldErrors,
) {
  return NextResponse.json({ message, errors }, { status });
}

export function jsonNotFound(message = "Work order not found") {
  return NextResponse.json({ message }, { status: 404 });
}

import { NextRequest, NextResponse } from "next/server";
import { jsonError, jsonNotFound } from "@/lib/api";
import {
  updateWorkOrderSchema,
  toFieldErrors,
} from "@/lib/work-orders/schema";
import {
  deleteWorkOrder,
  getWorkOrder,
  updateWorkOrder,
} from "@/lib/work-orders/repository";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export const dynamic = "force-dynamic";

export async function GET(_request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  const order = await getWorkOrder(id);

  if (!order) {
    return jsonNotFound();
  }

  return NextResponse.json(order);
}

export async function PUT(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return jsonError("Invalid JSON body");
  }

  const parsed = updateWorkOrderSchema.safeParse(body);

  if (!parsed.success) {
    return jsonError("Validation failed", 400, toFieldErrors(parsed.error));
  }

  const order = await updateWorkOrder(id, parsed.data);

  if (!order) {
    return jsonNotFound();
  }

  return NextResponse.json(order);
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  const removed = await deleteWorkOrder(id);

  if (!removed) {
    return jsonNotFound();
  }

  return new NextResponse(null, { status: 204 });
}

import { NextRequest, NextResponse } from "next/server";
import { jsonError } from "@/lib/api";
import {
  createWorkOrderSchema,
  toFieldErrors,
} from "@/lib/work-orders/schema";
import {
  createWorkOrder,
  listWorkOrders,
} from "@/lib/work-orders/repository";
import { STATUSES, type WorkOrderStatus } from "@/lib/work-orders/types";

export const dynamic = "force-dynamic";

function parseStatus(value: string | null): WorkOrderStatus | undefined {
  if (!value) return undefined;
  return STATUSES.includes(value as WorkOrderStatus)
    ? (value as WorkOrderStatus)
    : undefined;
}

export async function GET(request: NextRequest) {
  const status = parseStatus(request.nextUrl.searchParams.get("status"));
  const orders = await listWorkOrders({ status });
  return NextResponse.json(orders);
}

export async function POST(request: NextRequest) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return jsonError("Invalid JSON body");
  }

  const parsed = createWorkOrderSchema.safeParse(body);

  if (!parsed.success) {
    return jsonError("Validation failed", 400, toFieldErrors(parsed.error));
  }

  const order = await createWorkOrder(parsed.data);
  return NextResponse.json(order, { status: 201 });
}

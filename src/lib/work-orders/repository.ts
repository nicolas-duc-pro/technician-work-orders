import { randomUUID } from "crypto";
import { promises as fs } from "fs";
import path from "path";
import type { CreateWorkOrderInput, UpdateWorkOrderInput } from "./schema";
import type { WorkOrder, WorkOrderStatus } from "./types";

const DATA_PATH = path.join(process.cwd(), "data", "work-orders.json");

async function ensureStore(): Promise<void> {
  try {
    await fs.access(DATA_PATH);
  } catch {
    await fs.mkdir(path.dirname(DATA_PATH), { recursive: true });
    await fs.writeFile(DATA_PATH, "[]\n", "utf-8");
  }
}

async function readFile(): Promise<WorkOrder[]> {
  await ensureStore();
  const contents = await fs.readFile(DATA_PATH, "utf-8");
  return JSON.parse(contents) as WorkOrder[];
}

async function writeFile(orders: WorkOrder[]): Promise<void> {
  await fs.writeFile(DATA_PATH, `${JSON.stringify(orders, null, 2)}\n`, "utf-8");
}

export type ListWorkOrdersOptions = {
  status?: WorkOrderStatus;
};

export async function listWorkOrders(
  options: ListWorkOrdersOptions = {},
): Promise<WorkOrder[]> {
  const orders = await readFile();

  if (!options.status) {
    return orders.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  }

  return orders
    .filter((order) => order.status === options.status)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export async function getWorkOrder(id: string): Promise<WorkOrder | null> {
  const orders = await readFile();
  return orders.find((order) => order.id === id) ?? null;
}

export async function createWorkOrder(
  input: CreateWorkOrderInput,
): Promise<WorkOrder> {
  const orders = await readFile();
  const order: WorkOrder = {
    id: randomUUID(),
    title: input.title,
    description: input.description,
    priority: input.priority,
    status: "Open",
    updatedAt: new Date().toISOString(),
  };

  orders.push(order);
  await writeFile(orders);
  return order;
}

export async function updateWorkOrder(
  id: string,
  input: UpdateWorkOrderInput,
): Promise<WorkOrder | null> {
  const orders = await readFile();
  const index = orders.findIndex((order) => order.id === id);

  if (index === -1) {
    return null;
  }

  const updated: WorkOrder = {
    ...orders[index],
    title: input.title,
    description: input.description,
    priority: input.priority,
    status: input.status,
    updatedAt: new Date().toISOString(),
  };

  orders[index] = updated;
  await writeFile(orders);
  return updated;
}

export async function deleteWorkOrder(id: string): Promise<boolean> {
  const orders = await readFile();
  const next = orders.filter((order) => order.id !== id);

  if (next.length === orders.length) {
    return false;
  }

  await writeFile(next);
  return true;
}

export async function seedWorkOrders(orders: WorkOrder[]): Promise<void> {
  await ensureStore();
  await writeFile(orders);
}

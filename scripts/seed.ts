import { seedWorkOrders } from "../src/lib/work-orders/repository";
import type { WorkOrder } from "../src/lib/work-orders/types";

const now = Date.now();

const sampleOrders: WorkOrder[] = [
  {
    id: "a1f2c3d4-1111-4aaa-8bbb-ccccdddd0001",
    title: "Replace HVAC filter — Building A",
    description:
      "Quarterly filter swap on the rooftop unit. Bring ladder and spare MERV-13 filters from stock room.",
    priority: "Medium",
    status: "Open",
    updatedAt: new Date(now - 1000 * 60 * 45).toISOString(),
  },
  {
    id: "a1f2c3d4-1111-4aaa-8bbb-ccccdddd0002",
    title: "Elevator inspection follow-up",
    description:
      "Inspector flagged worn door rollers on car 2. Order parts and schedule after-hours window.",
    priority: "High",
    status: "In Progress",
    updatedAt: new Date(now - 1000 * 60 * 60 * 5).toISOString(),
  },
  {
    id: "a1f2c3d4-1111-4aaa-8bbb-ccccdddd0003",
    title: "Lobby lighting retrofit",
    description: "Swap remaining halogen fixtures to LED. Work completed and signed off.",
    priority: "Low",
    status: "Done",
    updatedAt: new Date(now - 1000 * 60 * 60 * 30).toISOString(),
  },
  {
    id: "a1f2c3d4-1111-4aaa-8bbb-ccccdddd0004",
    title: "Parking gate sensor calibration",
    description:
      "Entry gate intermittently fails to detect vehicles. Check loop detector and clean housing.",
    priority: "Medium",
    status: "Open",
    updatedAt: new Date(now - 1000 * 60 * 60 * 2).toISOString(),
  },
];

seedWorkOrders(sampleOrders)
  .then(() => {
    console.log(`Seeded ${sampleOrders.length} work orders.`);
  })
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  });

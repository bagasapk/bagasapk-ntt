import { DashboardProducts } from "@/section/DashboardProducts";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_dashboard/products/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <DashboardProducts />;
}

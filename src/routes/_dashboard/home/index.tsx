import DashboardHome from "@/section/DashboardHome";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_dashboard/home/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <DashboardHome />;
}

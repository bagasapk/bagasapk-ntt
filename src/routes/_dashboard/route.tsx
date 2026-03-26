import Title from "@/components/dashboard/title";
import useToken from "@/hooks/useToken";
import useGetMe from "@/queries/useGetMe";
import Dashboard from "@/section/Dashboard/route";
import { createFileRoute } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";

export const Route = createFileRoute("/_dashboard")({
  component: RouteComponent,
});

function RouteComponent() {
  useToken();
  const { isLoading, isError } = useGetMe();

  if (isLoading)
    return (
      <div className="flex gap-4 items-center justify-center h-screen">
        <Title />
        <Loader2 className="animate-spin" />
      </div>
    );
  if (isError)
    return (
      <div className="flex gap-4 items-center justify-center h-screen">
        <p className="text-sm">
          Error while fetching user data, will redirect to login page
        </p>
        <Loader2 className="animate-spin" />
      </div>
    );

  return <Dashboard />;
}

import { STRINGS } from "@/constants/strings";
import Login from "@/section/Login";
import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/login/")({
  component: RouteComponent,
  beforeLoad: () => {
    if (localStorage.getItem(STRINGS.accessToken)) {
      return redirect({ href: "/home" });
    }
  },
});

function RouteComponent() {
  return <Login />;
}

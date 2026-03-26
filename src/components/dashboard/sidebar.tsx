import { Button } from "@/components/ui/button";
import { menuItems } from "@/constants/config";
import { STRINGS } from "@/constants/strings";
import { cn } from "@/lib/utils";
import useDashboardStore from "@/stores/Dashboard.store";
import { useLocation, useNavigate } from "@tanstack/react-router";
import { ArrowLeftFromLine, X } from "lucide-react";
import Title from "./title";

export function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const isSidebarOpen = useDashboardStore((s) => s.isSidebarOpen);
  const setState = useDashboardStore((s) => s.setState);

  return (
    <aside
      className={cn(
        "absolute md:relative w-0 md:w-64 border-r border-border bg-card px-0 md:px-6 py-0 md:py-8 transition-all duration-300 -left-full md:left-0 overflow-hidden",
        isSidebarOpen && "block left-0 w-full absolute inset-0 z-50 px-6 py-8",
      )}
    >
      <div className="flex items-center justify-between mb-8">
        <Title />
        <Button
          className="md:hidden"
          onClick={() => setState({ isSidebarOpen: false })}
        >
          <X />
        </Button>
      </div>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.id;

          return (
            <Button
              key={item.id}
              variant="ghost"
              className={cn(
                "w-full justify-start gap-3 px-4 py-2.5",
                isActive &&
                  "bg-primary text-primary-foreground hover:bg-primary hover:text-white",
              )}
              onClick={() => {
                navigate({ to: item.id });
              }}
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Button>
          );
        })}
        <div className="absolute bottom-4 left-4 right-4">
          <Button
            variant="outline"
            className="w-full bg-red-500 text-white"
            onClick={() => {
              localStorage.removeItem(STRINGS.accessToken);
              localStorage.removeItem(STRINGS.refreshToken);
              navigate({ to: "/login" });
            }}
          >
            <ArrowLeftFromLine />
            Logout
          </Button>
        </div>
      </nav>
    </aside>
  );
}

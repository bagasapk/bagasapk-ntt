import { Button } from "@/components/ui/button";
import { menuItems } from "@/constants/config";
import useDashboardStore from "@/stores/Dashboard.store";
import { useLocation } from "@tanstack/react-router";
import { Menu } from "lucide-react";

export function Navbar() {
  const location = useLocation();
  const setState = useDashboardStore((s) => s.setState);

  return (
    <nav className="border-b border-border bg-card px-6 py-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            {menuItems.find((item) => item.id === location.pathname)?.label}
          </h1>
          <p className="text-sm text-muted-foreground">
            Welcome back to your workspace
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Button
            onClick={() => setState({ isSidebarOpen: true })}
            className="md:hidden"
          >
            <Menu />
          </Button>
        </div>
      </div>
    </nav>
  );
}

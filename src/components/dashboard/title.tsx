import { cn } from "@/lib/utils";

const Title = ({ className }: { className?: string }) => {
  return (
    <div className={cn(className)}>
      <h2 className="text-xl font-bold text-foreground">Bagasapk</h2>
      <p className="text-xs text-muted-foreground">Management System</p>
    </div>
  );
};

export default Title;

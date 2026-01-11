import { AdminSidebar } from "@/components/admin/sidebar";
import { AdminTopbar } from "@/components/admin/topbar";
import { AnimatedBackground } from "@/components/site/animated-background";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-dvh">
      <AnimatedBackground className="opacity-90" />
      <div className="flex min-h-dvh">
        <AdminSidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <AdminTopbar />
          <main className="container flex-1 py-8">{children}</main>
        </div>
      </div>
    </div>
  );
}


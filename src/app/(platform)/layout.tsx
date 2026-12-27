import { PlatformSidebar } from "@/components/platform/sidebar";
import { PlatformTopbar } from "@/components/platform/topbar";
import { PlatformMobileNav } from "@/components/platform/mobile-nav";

export default function PlatformLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-forge-black text-forge-cream">
      <PlatformSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <PlatformTopbar />
        <PlatformMobileNav />
        <main className="flex-1 p-4 md:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
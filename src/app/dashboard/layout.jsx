import SideMenu from "@/components/SideMenu";

export default function DashboardLayout({ children }) {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col bg-slate-50 md:flex-row">
      <SideMenu />
      <main className="min-w-0 flex-1 px-4 pb-8 pt-6 md:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
}
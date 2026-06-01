import { Sidebar } from "@/components/layout/Sidebar";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-full">
      <Sidebar />
      <main className="ml-64 flex-1 overflow-auto p-8">
        {children}
      </main>
    </div>
  );
}

// // import Sidebar from "../../components/dashboard/Sidebar";

// import { AppSidebar } from "@/components/dashboard/Sidebar";


// export default function DashboardLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <div className="flex">
//       <AppSidebar />
//       <main className="flex-1 p-6 bg-muted/40 min-h-screen">
//         {children}
//       </main>
//     </div>
//   );
// }


import { AppSidebar } from "@/components/dashboard/Sidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
 

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="flex-1">
   <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background px-6">
  <SidebarTrigger className="-ml-2" />   
  <h1 className="text-xl font-semibold">ShopFlax Admin Panel</h1>
</header>
        <div className="p-6">
          {children}
        </div>
      </main>
    </SidebarProvider>
  );
}
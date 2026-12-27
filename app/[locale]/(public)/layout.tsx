import "../globals.css";
import {
  SidebarProvider,
  SidebarTrigger,
  SidebarInset,
} from "@/components/ui/sidebar";
import { PublicSidebar } from "@/components/public-sidebar";

// type LayoutProps = {
//   children: React.ReactNode,
//   params: Promise<{ locale: string }>;
// }
export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  return (
    <SidebarProvider>
      <PublicSidebar />
      <SidebarInset>
        <header className="flex h-14 items-center px-4">
          <SidebarTrigger />
        </header>
        <main className="min-w-0">
          <div className="mx-auto w-full px-6">{children}</div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}

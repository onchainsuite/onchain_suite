import { AppSidebar } from "@/components/app-sidebar";
import { CommandBar, GetStartedSection } from "@/dashboard/components/new-user";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/ui/breadcrumb";
import { Separator } from "@/ui/separator";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/ui/sidebar";

export default function Page() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator
              orientation="vertical"
              className="mr-2 data-[orientation=vertical]:h-4"
            />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem className="hidden md:block">
                  <BreadcrumbLink href="#">
                    Building Your Application
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="hidden md:block" />
                <BreadcrumbItem>
                  <BreadcrumbPage>Data Fetching</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          <main className="flex-1 pb-4 md:pb-8">
            {/* Gradient Banner */}
            <div className="relative overflow-hidden rounded-xl bg-linear-to-r from-primary/10 via-secondary/10 to-accent/10 px-4 py-8 text-center md:rounded-2xl md:px-6 md:py-12">
              <div className="mx-auto max-w-4xl">
                <h1 className="text-balance text-2xl font-semibold tracking-tight text-foreground md:text-4xl">
                  Good evening, Mujeeb!
                </h1>
                <p className="mt-2 text-sm text-muted-foreground md:text-base">
                  Time to focus on what matters most
                </p>
              </div>
            </div>

            {/* Main Content */}
            <div className="mx-auto space-y-10 max-w-6xl px-3 py-6 md:px-6 md:py-8">
              {/* Command Bar */}
              <CommandBar />

              {/* Get Started Section */}
              <GetStartedSection />
            </div>
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}

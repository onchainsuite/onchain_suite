import { CommandBar, GetStartedSection } from "@/dashboard/components/new-user";
import { DashboardLayoutContent } from "@/dashboard/components/layout";

const breadcrumbs = [{ href: "/dashboard", label: "Home" }];

export default function Page() {
  return (
    <DashboardLayoutContent breadcrumbs={breadcrumbs} currentPage="Overview">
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
    </DashboardLayoutContent>
  );
}

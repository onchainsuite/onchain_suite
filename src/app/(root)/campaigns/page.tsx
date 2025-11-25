import { DashboardLayoutContent } from "@/dashboard/components/layout";
import { PRIVATE_ROUTES } from "@/config/app-routes";
import { NewUserFlow } from "@/campaigns/components";

const breadcrumbs = [
  { href: PRIVATE_ROUTES.HOME, label: "Home" },
  { href: PRIVATE_ROUTES.CAMPAIGNS, label: "Campaigns" },
];

export default function CampaignsListsPage() {
  return (
    <DashboardLayoutContent breadcrumbs={breadcrumbs} currentPage="">
      <NewUserFlow />
    </DashboardLayoutContent>
  );
}

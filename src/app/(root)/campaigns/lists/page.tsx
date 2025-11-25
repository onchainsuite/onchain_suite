import { DashboardLayoutContent } from "@/dashboard/components/layout";
import { CampaignsListsView } from "@/campaigns/pages/list";
import { PRIVATE_ROUTES } from "@/config/app-routes";

const breadcrumbs = [
  { href: PRIVATE_ROUTES.HOME, label: "Home" },
  { href: PRIVATE_ROUTES.CAMPAIGNS, label: "Campaigns" },
];

export default function CampaignsListsPage() {
  return (
    <DashboardLayoutContent breadcrumbs={breadcrumbs} currentPage="Lists">
      <CampaignsListsView />
    </DashboardLayoutContent>
  );
}

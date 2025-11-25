import { DashboardLayoutContent } from "@/dashboard/components/layout";
import { PRIVATE_ROUTES } from "@/config/app-routes";
import { CreateCampaignPage } from "@/campaigns/pages";

const breadcrumbs = [
  { href: PRIVATE_ROUTES.HOME, label: "Home" },
  { href: PRIVATE_ROUTES.CAMPAIGNS, label: "Campaigns" },
];

export default function NewCampaignPage() {
  return (
    <DashboardLayoutContent breadcrumbs={breadcrumbs} currentPage="New">
      <CreateCampaignPage />
    </DashboardLayoutContent>
  );
}

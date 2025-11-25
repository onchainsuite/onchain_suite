import { DashboardLayoutContent } from "@/dashboard/components/layout";
import { CampaignsListsView } from "@/campaigns/pages/list";

const breadcrumbs = [
  { href: "/dashboard/campaigns/lists", label: "Campaigns Lists" },
];

export default function CampaignsListsPage() {
  return (
    <DashboardLayoutContent
      breadcrumbs={breadcrumbs}
      currentPage="Campaigns Lists"
    >
      <CampaignsListsView />
    </DashboardLayoutContent>
  );
}

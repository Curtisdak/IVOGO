import { MobileHeader } from "@/components/layout/mobile-header";
import { MobileShell } from "@/components/layout/mobile-shell";
import { NotificationsView } from "@/features/users/components/notifications-view";

export default function NotificationsPage() {
  return (
    <MobileShell>
      <MobileHeader title="Notifications" backHref="/home" />
      <NotificationsView />
    </MobileShell>
  );
}

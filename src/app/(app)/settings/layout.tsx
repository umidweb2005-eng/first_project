import type * as React from "react";
import { Bell, Palette, SlidersHorizontal } from "lucide-react";

import type { NavItem } from "@/types/navigation";
import { ContentContainer } from "@/components/layout/content-container";
import { SettingsLayout } from "@/components/layout/settings-layout";

const settingsNav: NavItem[] = [
  { id: "general", title: "General", href: "/settings", icon: SlidersHorizontal },
  { id: "appearance", title: "Appearance", href: "/settings/appearance", icon: Palette },
  { id: "notifications", title: "Notifications", href: "/settings/notifications", icon: Bell },
];

export default function SettingsGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ContentContainer size="lg">
      <SettingsLayout
        items={settingsNav}
        description="Manage workspace preferences. (Foundation demo — no data is persisted.)"
      >
        {children}
      </SettingsLayout>
    </ContentContainer>
  );
}

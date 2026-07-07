"use client";

import {
  Bell,
  LogOut,
  Menu,
  Settings,
  User,
} from "lucide-react";

import { cn } from "@/lib/cn";
import { getInitials } from "@/lib/formatters";
import { useSidebar } from "@/hooks/use-sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SearchInput } from "@/components/navigation/search-input";
import { CompanySelector } from "./company-selector";
import { ThemeToggle } from "./theme-toggle";

export interface NavbarUser {
  name: string;
  email?: string;
  avatarUrl?: string;
}

export interface NavbarProps {
  /** Placeholder current user for the profile menu. */
  user?: NavbarUser;
  /** Notification count shown on the bell. */
  notificationCount?: number;
  className?: string;
}

const PLACEHOLDER_USER: NavbarUser = {
  name: "Jordan Rivera",
  email: "jordan@example.com",
};

/**
 * Navbar — the top application bar. Contains the mobile menu button, global
 * search, a company selector (placeholder), theme switch, notifications, and a
 * profile menu. All actions are UI-only placeholders (no auth/backend).
 */
export function Navbar({
  user = PLACEHOLDER_USER,
  notificationCount = 0,
  className,
}: NavbarProps) {
  const { isMobile, setMobileOpen } = useSidebar();

  return (
    <header
      className={cn(
        "sticky top-0 z-sticky flex h-14 items-center gap-2 border-b bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/80",
        className
      )}
    >
      {isMobile ? (
        <Button
          variant="ghost"
          size="icon"
          aria-label="Open navigation"
          onClick={() => setMobileOpen(true)}
        >
          <Menu className="size-5" />
        </Button>
      ) : null}

      <div className="hidden md:block">
        <CompanySelector />
      </div>

      <div className="flex flex-1 justify-center px-2 lg:justify-start lg:pl-4">
        <SearchInput
          placeholder="Search…"
          className="h-9 w-full max-w-md"
          aria-label="Global search"
        />
      </div>

      <div className="flex items-center gap-1">
        <ThemeToggle />

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Notifications"
              className="relative"
            >
              <Bell className="size-[1.15rem]" />
              {notificationCount > 0 ? (
                <Badge
                  variant="solid-danger"
                  className="absolute -right-0.5 -top-0.5 size-4 justify-center rounded-full p-0 text-[10px]"
                >
                  {notificationCount > 9 ? "9+" : notificationCount}
                </Badge>
              ) : null}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-72">
            <DropdownMenuLabel>Notifications</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <div className="px-2 py-6 text-center text-sm text-muted-foreground">
              You&apos;re all caught up.
            </div>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              className="ml-1 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              aria-label="Open profile menu"
            >
              <Avatar size="sm">
                {user.avatarUrl ? (
                  <AvatarImage src={user.avatarUrl} alt={user.name} />
                ) : null}
                <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
              </Avatar>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col">
                <span className="text-sm font-medium text-foreground">
                  {user.name}
                </span>
                {user.email ? (
                  <span className="text-xs text-muted-foreground">
                    {user.email}
                  </span>
                ) : null}
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <User className="text-muted-foreground" />
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings className="text-muted-foreground" />
              Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem destructive>
              <LogOut />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}

import { Link, useCanGoBack, useNavigate, useRouter, useRouterState, type LinkProps } from "@tanstack/react-router";
import { ChevronLeft, Home, MessageCircle, Star, User, Users } from "lucide-react";
import { useEffect, type ReactNode } from "react";
import { RideBanner } from "@/components/ride-screens";
import { AdmissionBanner } from "@/components/admission-screens";
import { AnnouncementPopup } from "@/components/announcements";
import { ANNOUNCEMENTS } from "@/lib/announcements";
import { accountsEnabled, hasRole, useAuth } from "@/services/auth";
import { THREADS } from "@/lib/content";
import { useApp } from "@/lib/store";
import { startMessages, useMessages } from "@/services/messages";

/** Unread messages: automatic updates, unread sponsored messages and unread sample conversations (same as the inbox dots). */
function useUnreadCount() {
  const updates = useMessages((s) => s.items);
  const read = useApp((s) => s.read);
  useEffect(() => {
    startMessages();
  }, []);
  return (
    updates.filter((m) => !m.read).length +
    ANNOUNCEMENTS.filter((ad) => !read[ad.id]).length +
    THREADS.filter((t) => t.unread && !read[t.id]).length
  );
}

const TABS = [
  { to: "/", label: "Home", icon: Home, match: (p: string) => p === "/" },
  { to: "/messages", label: "Messages", icon: MessageCircle, match: (p: string) => p.startsWith("/messages") },
  { to: "/community", label: "Community", icon: Users, match: (p: string) => p.startsWith("/community") },
  { to: "/profile", label: "Profile", icon: User, match: (p: string) => p.startsWith("/profile") },
] as const;

export function Screen({ children, nav = true }: { children: ReactNode; nav?: boolean }) {
  return (
    <div className="stage">
      <div className="phone">
        <TopBar />
        <RideBanner />
        <AdmissionBanner />
        <div className={nav ? "scroll with-nav" : "scroll"}>{children}</div>
        {nav ? <BottomNav /> : null}
        <AnnouncementPopup />
      </div>
    </div>
  );
}

function TopBar() {
  const router = useRouter();
  const navigate = useNavigate();
  const canGoBack = useCanGoBack();
  const path = useRouterState({ select: (s) => s.location.pathname });
  // Only accounts with the provider role see the provider console (in the open demo, everyone does).
  const canSeeProvider = hasRole(useAuth(), "provider");
  const onProvider = /^\/tools\/(provider|provider-dash|provider-account|provider-practice|outreach|case|soap|peer-dash|ride-review|admission-review|transportation)$/.test(path);

  return (
    <div className="topbar">
      <button
        type="button"
        aria-label="Back"
        disabled={!canGoBack && path === "/"}
        onClick={() => {
          if (canGoBack) router.history.back();
          else if (path !== "/") void navigate({ to: "/" });
        }}
      >
        <ChevronLeft size={22} />
      </button>
      {accountsEnabled ? <span className="demo-pill">Demo · fictional data</span> : null}
      {canSeeProvider ? (
        <Link to="/tools/$page" params={{ page: "provider" }} aria-label="Provider console" data-active={onProvider ? "true" : "false"}>
          <Star size={18} fill={onProvider ? "currentColor" : "none"} />
        </Link>
      ) : (
        <span aria-hidden="true" />
      )}
    </div>
  );
}

function BottomNav() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const unread = useUnreadCount();
  return (
    <nav className="nav" aria-label="Primary">
      {TABS.map((tab) => {
        const Icon = tab.icon;
        const active = tab.match(path);
        return (
          <Link key={tab.to} to={tab.to} data-active={active ? "true" : "false"}>
            <span className="nav-icon">
              <Icon size={22} strokeWidth={active ? 2.4 : 1.8} />
              {tab.to === "/messages" && unread > 0 ? (
                <span className="nav-badge" aria-label={`${unread} unread`} data-unread={unread}>
                  {unread > 9 ? "9+" : unread}
                </span>
              ) : null}
            </span>
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function Back({ to, label = "Back" }: { to: LinkProps["to"]; label?: string }) {
  return (
    <Link to={to} className="inline-flex items-center gap-1 text-sm font-semibold text-teal">
      <ChevronLeft size={18} />
      {label}
    </Link>
  );
}

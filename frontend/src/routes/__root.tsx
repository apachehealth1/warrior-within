import { createRootRoute, Outlet } from "@tanstack/react-router";

// The page wrapper (title, fonts, icon) lives in index.html; each screen draws its own frame.
export const Route = createRootRoute({ component: () => <Outlet /> });

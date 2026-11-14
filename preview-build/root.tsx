// Preview-only stand-in for src/routes/__root.tsx: the page wrapper lives in index.html, so this just renders the screen.
import { createRootRoute, Outlet } from "@tanstack/react-router";
export const Route = createRootRoute({ component: () => <Outlet /> });

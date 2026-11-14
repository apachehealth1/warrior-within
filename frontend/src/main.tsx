import "./styles.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createHashHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { AppErrorComponent } from "@/lib/error-component";
import { routeTree } from "./routeTree.gen";

// Screens are addressed as #/tools/nemt etc. This works on any host with no server
// rewrite rules (Namecheap, Azure Static Web Apps, the Claude preview).
const router = createRouter({ routeTree, history: createHashHistory(), defaultErrorComponent: AppErrorComponent });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);

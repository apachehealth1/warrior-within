// Preview-only entry: same routes and screens, with #-based navigation so it runs as a static page.
import "./preview.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createHashHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { AppErrorComponent } from "@/lib/error-component";
import { routeTree } from "../src/routeTree.gen";

const router = createRouter({ routeTree, history: createHashHistory(), defaultErrorComponent: AppErrorComponent });
createRoot(document.getElementById("root")!).render(<StrictMode><RouterProvider router={router} /></StrictMode>);

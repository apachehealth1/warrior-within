/**
 * Where the app gets SHARED demo data (rides, and later accounts and other shared features).
 * Data that stays on each device (medical info, journal, mood, goals…) never goes through here;
 * it lives in src/lib/store.ts and is saved in that browser only.
 *
 *   "claude-preview" → Claude's shared storage (the Claude preview link)
 *   "this-device"    → this browser only (no backend; tabs of one browser still sync)
 *   "php-api"        → the PHP + MySQL backend on Namecheap (coming next), later Azure
 *
 * Chosen at build time: `npm run build:preview` → claude-preview; `npm run build` → this-device
 * until the PHP backend exists. Override with VITE_DATA_SOURCE / VITE_API_BASE_URL (public values only:
 * never put passwords or keys in frontend settings — everything here ends up in the browser).
 */
export type DataSource = "claude-preview" | "this-device" | "php-api";

const fromEnv = import.meta.env.VITE_DATA_SOURCE as DataSource | undefined;

export const appConfig = {
  dataSource: fromEnv ?? (import.meta.env.MODE === "claude-preview" ? "claude-preview" : "this-device"),
  /** Where the PHP API lives, relative to the website (e.g. https://demo.warriorwith.in/api). */
  apiBaseUrl: (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? "./api",
} satisfies { dataSource: DataSource; apiBaseUrl: string };

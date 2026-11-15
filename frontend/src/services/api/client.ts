/**
 * The one place the app talks to the PHP backend.
 * - Requests go to <apiBaseUrl>?r=<route> (works on any host, no rewrite rules)
 * - The session cookie is HttpOnly (scripts can't read it); the browser sends it automatically
 * - Every change request carries the CSRF token the server issued for this session
 */
import { appConfig } from "@/services/config";

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: string,
    message: string,
  ) {
    super(message);
  }
}

let csrfToken = "";
const listeners = new Set<(error: ApiError) => void>();

export function setCsrfToken(token: string) {
  csrfToken = token;
}

/** Lets the auth layer react when the server says "signed out" or "change your password first". */
export function onApiError(listener: (error: ApiError) => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function url(route: string) {
  const base = appConfig.apiBaseUrl.endsWith("/") ? appConfig.apiBaseUrl : `${appConfig.apiBaseUrl}/`;
  return `${base}?r=${encodeURIComponent(route)}`;
}

async function parse<T>(response: Response): Promise<T> {
  let payload: { ok?: boolean; data?: T; error?: { code?: string; message?: string } } | null = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }
  if (!response.ok || !payload?.ok) {
    const error = new ApiError(
      response.status,
      payload?.error?.code ?? "network",
      payload?.error?.message ?? "The demo server couldn't be reached. Please check your connection and try again.",
    );
    listeners.forEach((fn) => fn(error));
    throw error;
  }
  return payload.data as T;
}

export async function apiGet<T>(route: string): Promise<T> {
  let response: Response;
  try {
    response = await fetch(url(route), { credentials: "same-origin", headers: { Accept: "application/json" } });
  } catch {
    throw new ApiError(0, "network", "The demo server couldn't be reached. Please check your connection and try again.");
  }
  return parse<T>(response);
}

async function postOnce(route: string, body: unknown): Promise<Response> {
  try {
    return await fetch(url(route), {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json", Accept: "application/json", "X-CSRF-Token": csrfToken },
      body: JSON.stringify(body),
    });
  } catch {
    throw new ApiError(0, "network", "The demo server couldn't be reached. Please check your connection and try again.");
  }
}

/** Fetches the current session's CSRF token (e.g. after the server ended an old session). */
async function refreshToken() {
  const data = await apiGet<{ csrfToken: string }>("session");
  setCsrfToken(data.csrfToken);
}

export async function apiPost<T>(route: string, body: unknown = {}): Promise<T> {
  let response = await postOnce(route, body);
  if (response.status === 403) {
    // If the session changed on the server (signed out elsewhere, password reset), the token is stale:
    // get the new one and try once more.
    const peek = (await response.clone().json().catch(() => null)) as { error?: { code?: string } } | null;
    if (peek?.error?.code === "csrf") {
      await refreshToken();
      response = await postOnce(route, body);
    }
  }
  const data = await parse<T>(response);
  const token = (data as { csrfToken?: unknown } | null)?.csrfToken;
  if (typeof token === "string") setCsrfToken(token);
  return data;
}

/** Downloads a file from a GET route (used for the admin export). */
export async function apiDownload(route: string): Promise<{ blob: Blob; filename: string }> {
  const response = await fetch(url(route), { credentials: "same-origin" });
  if (!response.ok) await parse(response);
  const disposition = response.headers.get("Content-Disposition") ?? "";
  const filename = /filename="([^"]+)"/.exec(disposition)?.[1] ?? "warrior-within-export.json";
  return { blob: await response.blob(), filename };
}

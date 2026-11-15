/**
 * Account screens for the invite-only demo (PHP backend): sign in, create account, first-time
 * setup, change password, my account, and the administrator page. Built from the app's existing
 * header, card, button and field styles.
 */
import { Link, useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useId, useState, type FormEvent, type ReactNode } from "react";
import { Head } from "@/components/more-screens";
import { Screen } from "@/components/shell";
import { ApiError } from "@/services/api/client";
import {
  changePassword,
  completeSetup,
  hasRole,
  register,
  signIn,
  signOut,
  updateProfile,
  useAuth,
  type Role,
} from "@/services/auth";
import { PERSONAS, personaById } from "@/services/auth/personas";
import { applyPersonaOnDevice } from "@/services/device-data";
import * as admin from "@/services/admin";
import { resetDemo, startRides } from "@/services/rides";
import { AdminAdmissions, ProviderRouting } from "@/components/admission-screens";
import type { AdmissionRequest } from "@/services/admissions";

const MIN_PASSWORD = 12;

// ---------- Small shared pieces ----------

export function DemoNotice() {
  return (
    <p className="rounded-xl bg-line px-3 py-2 text-center text-xs font-semibold text-ink">
      Demonstration only. Use fictional information. Do not enter real personal or health information.
    </p>
  );
}

function Problem({ text }: { text: string | null }) {
  return text ? (
    <p role="alert" className="text-center text-sm font-semibold text-[#c44747]">
      {text}
    </p>
  ) : null;
}

function Done({ text }: { text: string | null }) {
  return text ? <p className="text-center text-sm font-semibold text-good">{text}</p> : null;
}

function Input(props: { label: string; value: string; onChange: (v: string) => void; type?: string; autoComplete?: string; hint?: string; name?: string }) {
  const id = useId();
  return (
    <div>
      <label className="font-bold" htmlFor={id}>
        {props.label}
      </label>
      <input
        id={id}
        className="field mt-1 font-normal"
        type={props.type ?? "text"}
        name={props.name}
        value={props.value}
        autoComplete={props.autoComplete}
        aria-describedby={props.hint ? `${id}-hint` : undefined}
        onChange={(event) => props.onChange(event.target.value)}
      />
      {props.hint ? (
        <span id={`${id}-hint`} className="mt-1 block text-xs font-normal text-muted">
          {props.hint}
        </span>
      ) : null}
    </div>
  );
}

function message(error: unknown) {
  return error instanceof ApiError || error instanceof Error ? error.message : "Something went wrong. Please try again.";
}

function useSubmit() {
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const submit = useCallback(async (action: () => Promise<void>) => {
    setBusy(true);
    setProblem(null);
    try {
      await action();
    } catch (error) {
      setProblem(message(error));
    } finally {
      setBusy(false);
    }
  }, []);
  return { busy, problem, setProblem, submit };
}

async function copy(text: string, done: (msg: string) => void) {
  try {
    await navigator.clipboard.writeText(text);
    done("Copied.");
  } catch {
    done("Select the text and copy it by hand.");
  }
}

function when(iso: string | null) {
  if (!iso) return "never";
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? iso : date.toLocaleString([], { dateStyle: "medium", timeStyle: "short" });
}

// ---------- Loading / unavailable ----------

export function LoadingScreen() {
  return (
    <Screen nav={false}>
      <div className="px-4 pt-16">
        <Head title="Warrior Within" sub="Loading…" />
      </div>
    </Screen>
  );
}

export function UnavailableScreen({ problem }: { problem: string | null }) {
  return (
    <Screen nav={false}>
      <div className="px-4 pt-10">
        <Head title="Can't reach the demo" />
        <p className="card mt-4 px-4 py-4 text-center text-sm text-ink">{problem ?? "Please check your connection and reload the page."}</p>
        <button className="btn mt-4 w-full" type="button" onClick={() => window.location.reload()}>
          Try Again
        </button>
      </div>
    </Screen>
  );
}

export function AccessDenied({ what = "This area" }: { what?: string }) {
  return (
    <Screen nav>
      <div className="px-4 pt-6">
        <Head title="Provider Access Only" />
        <p className="card mt-4 px-4 py-4 text-center text-sm text-ink">
          {what} is for approved provider accounts. If you need access, ask the demo administrator.
        </p>
        <Link to="/" className="btn mt-4 w-full">
          Back to Home
        </Link>
      </div>
    </Screen>
  );
}

// ---------- Sign in ----------

export function SignInScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { busy, problem, submit } = useSubmit();
  const navigate = useNavigate();
  return (
    <Screen nav={false}>
      <div className="px-4 pt-6 pb-6">
        <Head title="Welcome Back, Warrior" sub="Sign in to the invitation-only demo" />
        <form
          className="card mt-4 flex flex-col gap-3 p-4 text-sm text-ink"
          onSubmit={(event: FormEvent) => {
            event.preventDefault();
            void submit(async () => {
              await signIn(email, password);
              void navigate({ to: "/" });
            });
          }}
        >
          <DemoNotice />
          <Input label="Email" type="email" autoComplete="username" value={email} onChange={setEmail} />
          <Input label="Password" type="password" autoComplete="current-password" value={password} onChange={setPassword} />
          <button className="btn mt-1" type="submit" disabled={busy}>
            {busy ? "Signing In…" : "Sign In"}
          </button>
          <Problem text={problem} />
          <p className="text-center text-xs text-muted">Forgot your password? Ask the demo administrator for a temporary one.</p>
        </form>
        <Link to="/register" search={{ code: "" }} className="btn ghost mt-3 w-full">
          I Have an Invitation
        </Link>
      </div>
    </Screen>
  );
}

// ---------- Create account ----------

function PersonaPicker({ value, onChange }: { value: string; onChange: (id: string) => void }) {
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="font-bold">Choose a fictional persona</legend>
      <span className="text-xs text-muted">Your profile and medical screens will show this made-up person's details, on your device only.</span>
      {PERSONAS.map((persona) => (
        <label key={persona.id} className={`flex cursor-pointer items-center gap-3 rounded-2xl border px-3 py-2 ${value === persona.id ? "border-teal bg-white" : "border-line"}`}>
          <input type="radio" name="persona" value={persona.id} checked={value === persona.id} onChange={() => onChange(persona.id)} />
          <span>
            <span className="block font-bold">{persona.label}</span>
            <span className="block text-xs text-muted">{persona.summary}</span>
          </span>
        </label>
      ))}
    </fieldset>
  );
}

export function RegisterScreen({ initialCode }: { initialCode: string }) {
  const [code, setCode] = useState(initialCode);
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [personaId, setPersonaId] = useState("joe");
  const [agree, setAgree] = useState(false);
  const { busy, problem, setProblem, submit } = useSubmit();
  const navigate = useNavigate();
  return (
    <Screen nav={false}>
      <div className="px-4 pt-6 pb-6">
        <Head title="Create Your Account" sub="Invitation-only demonstration" />
        <form
          className="card mt-4 flex flex-col gap-3 p-4 text-sm text-ink"
          onSubmit={(event: FormEvent) => {
            event.preventDefault();
            if (password !== confirm) return setProblem("The two passwords don't match.");
            if (!agree) return setProblem("Please confirm that you will use fictional information only.");
            void submit(async () => {
              await register({ inviteCode: code, email, displayName, password, personaId, acceptDemoTerms: agree });
              void navigate({ to: "/" });
            });
          }}
        >
          <DemoNotice />
          <Input label="Invitation Code" value={code} onChange={setCode} hint="From the invitation you received, e.g. ABCD-EFGH-JKLM-NPQR-STUV" />
          <Input label="Display Name" value={displayName} onChange={setDisplayName} autoComplete="nickname" hint="A first name or nickname is enough." />
          <Input label="Email" type="email" value={email} onChange={setEmail} autoComplete="username" hint="Used only to sign in to this demo." />
          <Input
            label="Password"
            type="password"
            value={password}
            onChange={setPassword}
            autoComplete="new-password"
            hint={`At least ${MIN_PASSWORD} characters. A short phrase works well, e.g. "river-lantern-morning".`}
          />
          <Input label="Confirm Password" type="password" value={confirm} onChange={setConfirm} autoComplete="new-password" />
          <PersonaPicker value={personaId} onChange={setPersonaId} />
          <label className="flex items-start gap-2 rounded-2xl border border-line px-3 py-2">
            <input className="mt-1" type="checkbox" checked={agree} onChange={(event) => setAgree(event.target.checked)} />
            <span>I understand this is a demonstration. I will use fictional information only and will not enter real personal, medical or health information.</span>
          </label>
          <button className="btn mt-1" type="submit" disabled={busy}>
            {busy ? "Creating Account…" : "Create Account"}
          </button>
          <Problem text={problem} />
        </form>
        <Link to="/sign-in" className="btn ghost mt-3 w-full">
          I Already Have an Account
        </Link>
      </div>
    </Screen>
  );
}

// ---------- First-time setup ----------

export function SetupScreen() {
  const [setupCode, setSetupCode] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const { busy, problem, setProblem, submit } = useSubmit();
  const navigate = useNavigate();
  return (
    <Screen nav={false}>
      <div className="px-4 pt-6 pb-6">
        <Head title="First-Time Setup" sub="Create the administrator account" />
        <form
          className="card mt-4 flex flex-col gap-3 p-4 text-sm text-ink"
          onSubmit={(event: FormEvent) => {
            event.preventDefault();
            if (password !== confirm) return setProblem("The two passwords don't match.");
            void submit(async () => {
              await completeSetup({ setupCode, email, displayName, password });
              void navigate({ to: "/admin" });
            });
          }}
        >
          <p className="text-center">This screen works only once. It needs the setup code you wrote in your private settings file (config.php).</p>
          <Input label="Setup Code" type="password" value={setupCode} onChange={setSetupCode} autoComplete="off" />
          <Input label="Your Name" value={displayName} onChange={setDisplayName} autoComplete="name" />
          <Input label="Email" type="email" value={email} onChange={setEmail} autoComplete="username" />
          <Input label="Password" type="password" value={password} onChange={setPassword} autoComplete="new-password" hint={`At least ${MIN_PASSWORD} characters.`} />
          <Input label="Confirm Password" type="password" value={confirm} onChange={setConfirm} autoComplete="new-password" />
          <button className="btn mt-1" type="submit" disabled={busy}>
            {busy ? "Creating…" : "Create Administrator"}
          </button>
          <Problem text={problem} />
        </form>
      </div>
    </Screen>
  );
}

// ---------- Change password ----------

export function ChangePasswordScreen() {
  const auth = useAuth();
  const forced = Boolean(auth.user?.mustChangePassword);
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [done, setDone] = useState<string | null>(null);
  const { busy, problem, setProblem, submit } = useSubmit();
  const navigate = useNavigate();
  return (
    <Screen nav={!forced}>
      <div className="px-4 pt-6 pb-6">
        <Head title={forced ? "Choose a New Password" : "Change Password"} sub={forced ? "You signed in with a temporary password" : undefined} />
        <form
          className="card mt-4 flex flex-col gap-3 p-4 text-sm text-ink"
          onSubmit={(event: FormEvent) => {
            event.preventDefault();
            if (next !== confirm) return setProblem("The two new passwords don't match.");
            void submit(async () => {
              await changePassword(current, next);
              setDone("Password changed.");
              setCurrent("");
              setNext("");
              setConfirm("");
              if (forced) void navigate({ to: "/" });
            });
          }}
        >
          <Input label={forced ? "Temporary Password" : "Current Password"} type="password" value={current} onChange={setCurrent} autoComplete="current-password" />
          <Input label="New Password" type="password" value={next} onChange={setNext} autoComplete="new-password" hint={`At least ${MIN_PASSWORD} characters.`} />
          <Input label="Confirm New Password" type="password" value={confirm} onChange={setConfirm} autoComplete="new-password" />
          <button className="btn mt-1" type="submit" disabled={busy}>
            {busy ? "Saving…" : "Save New Password"}
          </button>
          <Problem text={problem} />
          <Done text={done} />
        </form>
        {forced ? (
          <button className="btn ghost mt-3 w-full" type="button" onClick={() => void signOut()}>
            Sign Out
          </button>
        ) : (
          <Link to="/account" className="btn ghost mt-3 w-full">
            Back to My Account
          </Link>
        )}
      </div>
    </Screen>
  );
}

// ---------- My account ----------

export function AccountScreen() {
  const auth = useAuth();
  const user = auth.user!;
  const [displayName, setDisplayName] = useState(user.displayName);
  const [personaId, setPersonaId] = useState(user.personaId);
  const [done, setDone] = useState<string | null>(null);
  const { busy, problem, submit } = useSubmit();
  const navigate = useNavigate();
  const personaChanged = personaId !== user.personaId;
  const roleLabel: Record<Role, string> = { patient: "Member", provider: "Provider", admin: "Administrator" };

  return (
    <Screen nav>
      <div className="px-4 pt-6 pb-6">
        <Head title="My Account" sub={`${roleLabel[user.role]} · ${user.email}`} />
        <form
          className="card mt-4 flex flex-col gap-3 p-4 text-sm text-ink"
          onSubmit={(event: FormEvent) => {
            event.preventDefault();
            setDone(null);
            void submit(async () => {
              await updateProfile(displayName, personaId);
              if (personaChanged) applyPersonaOnDevice(personaId);
              setDone(personaChanged ? `Saved. This device now shows ${personaById(personaId).label}'s fictional details.` : "Saved.");
            });
          }}
        >
          <DemoNotice />
          <Input label="Display Name" value={displayName} onChange={setDisplayName} />
          <PersonaPicker value={personaId} onChange={setPersonaId} />
          {personaChanged ? (
            <p className="text-xs font-semibold text-ink">Saving replaces the profile and medical details on this device with the new persona's. Your journal, goals and reminders stay.</p>
          ) : null}
          <button className="btn mt-1" type="submit" disabled={busy}>
            {busy ? "Saving…" : "Save"}
          </button>
          <Problem text={problem} />
          <Done text={done} />
        </form>
        <Link to="/change-password" className="btn ghost mt-3 w-full">
          Change Password
        </Link>
        {hasRole(auth, "admin") ? (
          <Link to="/admin" className="btn ghost mt-3 w-full">
            Administrator Tools
          </Link>
        ) : null}
        <button
          className="btn ghost mt-3 w-full"
          type="button"
          onClick={() =>
            void submit(async () => {
              await signOut();
              void navigate({ to: "/sign-in" });
            })
          }
        >
          Sign Out
        </button>
        <p className="mt-3 text-center text-xs text-muted">Profile, medical, journal and mood information stays on this device and is never sent to the demo server.</p>
      </div>
    </Screen>
  );
}

// ---------- Administrator ----------

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article className="card mt-4 flex flex-col gap-3 p-4 text-sm text-ink">
      <h2 className="font-display text-xl font-semibold">{title}</h2>
      {children}
    </article>
  );
}

function Secret({ label, value, note }: { label: string; value: string; note: string }) {
  const [copied, setCopied] = useState<string | null>(null);
  return (
    <div className="rounded-2xl border border-teal bg-white px-3 py-3">
      <p className="font-bold">{label}</p>
      <p className="mt-1 font-mono text-base break-all select-all" data-secret>
        {value}
      </p>
      <p className="mt-1 text-xs text-muted">{note}</p>
      <button className="btn slim mt-2 w-full" type="button" onClick={() => void copy(value, setCopied)}>
        Copy
      </button>
      {copied ? <p className="mt-1 text-center text-xs">{copied}</p> : null}
    </div>
  );
}

export function AdminScreen() {
  const auth = useAuth();
  const me = auth.user!;
  const [users, setUsers] = useState<admin.AdminUser[]>([]);
  const [invites, setInvites] = useState<admin.Invite[]>([]);
  const [admissions, setAdmissions] = useState<AdmissionRequest[]>([]);
  const [confirmAdmReset, setConfirmAdmReset] = useState(false);
  const [inviteRole, setInviteRole] = useState<"patient" | "provider">("patient");
  const [inviteNote, setInviteNote] = useState("");
  const [inviteDays, setInviteDays] = useState("14");
  const [newInvite, setNewInvite] = useState<admin.NewInvite | null>(null);
  const [temp, setTemp] = useState<{ name: string; password: string; expiresAt: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [done, setDone] = useState<string | null>(null);
  const { busy, problem, submit } = useSubmit();

  const reload = useCallback(async () => {
    const [u, i, a] = await Promise.all([admin.listUsers(), admin.listInvites(), admin.listAdmissions()]);
    setUsers(u);
    setInvites(i);
    setAdmissions(a);
  }, []);

  useEffect(() => {
    startRides();
    void submit(reload);
    // Keep the lists current while the page is open (new sign-ups, used invitations).
    const quiet = () => void reload().catch(() => undefined);
    const timer = window.setInterval(quiet, 15000);
    const onFocus = () => quiet();
    window.addEventListener("focus", onFocus);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", onFocus);
    };
  }, [reload, submit]);

  const act = (action: () => Promise<unknown>, success: string) =>
    void submit(async () => {
      setDone(null);
      await action();
      await reload();
      setDone(success);
    });

  return (
    <Screen nav>
      <div className="px-4 pt-6 pb-6">
        <Head title="Administrator Tools" sub="Invitations, accounts and demo data" />
        <div className="mt-3">
          <DemoNotice />
        </div>
        <Problem text={problem} />
        <Done text={done} />

        <Section title="Invite Someone">
          <label className="font-bold">
            Account type
            <select className="field mt-1 font-normal" value={inviteRole} onChange={(event) => setInviteRole(event.target.value as "patient" | "provider")}>
              <option value="patient">Member (patient experience)</option>
              <option value="provider">Provider (adds the provider console)</option>
            </select>
          </label>
          <Input label="Note (who it's for)" value={inviteNote} onChange={setInviteNote} hint="Only you see this, e.g. “Sam – investor friend”." />
          <label className="font-bold">
            Valid for
            <select className="field mt-1 font-normal" value={inviteDays} onChange={(event) => setInviteDays(event.target.value)}>
              {["3", "7", "14", "30"].map((d) => (
                <option key={d} value={d}>
                  {d} days
                </option>
              ))}
            </select>
          </label>
          <button
            className="btn"
            type="button"
            disabled={busy}
            onClick={() =>
              void submit(async () => {
                setDone(null);
                setNewInvite(await admin.createInvite(inviteRole, inviteNote, Number(inviteDays)));
                setInviteNote("");
                await reload();
              })
            }
          >
            Create Invitation
          </button>
          {newInvite ? (
            <>
              <Secret label="Invitation link (send this)" value={newInvite.link} note="Shown only now. It works once and expires automatically." />
              <Secret label="Invitation code" value={newInvite.code} note="The same invitation, if they prefer to type it on the Create Account screen." />
            </>
          ) : null}
        </Section>

        <Section title="Invitations">
          {invites.length === 0 ? <p>No invitations yet.</p> : null}
          <ul className="flex flex-col gap-2">
            {invites.map((invite) => (
              <li key={invite.id} className="rounded-2xl border border-line px-3 py-2">
                <p className="font-bold">
                  {invite.note || "(no note)"} · {invite.role === "provider" ? "Provider" : "Member"}
                </p>
                <p className="text-xs text-muted">
                  {invite.status === "used" ? `Used by ${invite.usedBy}` : invite.status === "open" ? `Open until ${when(invite.expiresAt)}` : invite.status === "revoked" ? "Revoked" : "Expired"}
                </p>
                {invite.status === "open" ? (
                  <button className="btn alert slim mt-2" type="button" disabled={busy} onClick={() => act(() => admin.revokeInvite(invite.id), "Invitation revoked.")}>
                    Revoke
                  </button>
                ) : null}
              </li>
            ))}
          </ul>
        </Section>

        <button className="btn ghost slim mt-4 w-full" type="button" disabled={busy} onClick={() => act(reload, "Lists refreshed.")}>
          Refresh Lists
        </button>

        <Section title="Accounts">
          {temp ? <Secret label={`Temporary password for ${temp.name}`} value={temp.password} note={`Shown only now. Give it to them privately. It expires ${when(temp.expiresAt)}, and they must choose a new password when they sign in.`} /> : null}
          <ul className="flex flex-col gap-2">
            {users.map((user) => {
              const self = user.id === me.id;
              return (
                <li key={user.id} className="rounded-2xl border border-line px-3 py-3" data-account={user.email}>
                  <p className="font-bold">
                    {user.displayName} {self ? "(you)" : ""}
                  </p>
                  <p className="text-xs break-all text-muted">{user.email}</p>
                  <p className="text-xs text-muted">
                    {user.status === "disabled" ? "Turned off · " : ""}
                    {user.mustChangePassword ? "Must choose a new password · " : ""}Last sign-in: {when(user.lastLoginAt)}
                  </p>
                  <label className="mt-2 block font-bold">
                    Role
                    <select
                      className="field mt-1 font-normal"
                      value={user.role}
                      disabled={busy || self}
                      onChange={(event) => act(() => admin.setRole(user.id, event.target.value as Role), `${user.displayName} is now ${event.target.value}.`)}
                    >
                      <option value="patient">Member</option>
                      <option value="provider">Provider</option>
                      <option value="admin">Administrator</option>
                    </select>
                  </label>
                  {user.role === "provider" || user.role === "admin" ? (
                    <ProviderRouting
                      key={`${user.id}-${user.providerProfile?.facilityId ?? ""}-${(user.providerProfile?.categories ?? []).join()}`}
                      user={user}
                      busy={busy}
                      onSave={(facilityId, categories) => act(() => admin.setProviderProfile(user.id, facilityId, categories), `Routing saved for ${user.displayName}.`)}
                    />
                  ) : null}
                  {self ? null : (
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      <button
                        className="btn slim"
                        type="button"
                        disabled={busy}
                        onClick={() =>
                          void submit(async () => {
                            setDone(null);
                            const result = await admin.resetPassword(user.id);
                            setTemp({ name: user.displayName, password: result.temporaryPassword, expiresAt: result.expiresAt });
                            await reload();
                          })
                        }
                      >
                        Reset Password
                      </button>
                      <button
                        className={`btn slim ${user.status === "active" ? "alert" : ""}`}
                        type="button"
                        disabled={busy}
                        onClick={() => act(() => admin.setStatus(user.id, user.status === "active" ? "disabled" : "active"), user.status === "active" ? "Account turned off." : "Account turned on.")}
                      >
                        {user.status === "active" ? "Turn Off" : "Turn On"}
                      </button>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </Section>

        <Section title="Admission Requests">
          <AdminAdmissions requests={admissions} />
        </Section>

        <Section title="Demo Data">
          <button className="btn" type="button" disabled={busy} onClick={() => act(() => admin.downloadExport(), "Export downloaded.")}>
            Download Data Export
          </button>
          <p className="text-xs text-muted">A file with accounts, invitations, rides and admission requests (no passwords or invitation codes), for backups or a future move to Azure.</p>
          {confirmReset ? (
            <div className="grid grid-cols-2 gap-2">
              <button
                className="btn alert slim"
                type="button"
                onClick={() =>
                  void submit(async () => {
                    setConfirmReset(false);
                    const error = await resetDemo();
                    if (error) throw new Error(error);
                    setDone("All demo rides cleared.");
                  })
                }
              >
                Yes, clear rides
              </button>
              <button className="btn ghost slim" type="button" onClick={() => setConfirmReset(false)}>
                Cancel
              </button>
            </div>
          ) : (
            <button className="btn ghost slim" type="button" onClick={() => setConfirmReset(true)}>
              Reset Demo Rides
            </button>
          )}
          {confirmAdmReset ? (
            <div className="grid grid-cols-2 gap-2">
              <button
                className="btn alert slim"
                type="button"
                onClick={() => {
                  setConfirmAdmReset(false);
                  act(() => admin.resetAdmissionRequests(), "All demo admission requests cleared.");
                }}
              >
                Yes, clear admissions
              </button>
              <button className="btn ghost slim" type="button" onClick={() => setConfirmAdmReset(false)}>
                Cancel
              </button>
            </div>
          ) : (
            <button className="btn ghost slim" type="button" onClick={() => setConfirmAdmReset(true)}>
              Reset Demo Admission Requests
            </button>
          )}
        </Section>
      </div>
    </Screen>
  );
}

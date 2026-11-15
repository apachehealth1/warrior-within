/**
 * Device-only data (profile details, medical info, journal, mood, goals, reminders…) lives in
 * src/lib/store.ts and is saved ONLY in this browser. It is never sent to the server.
 *
 * In the signed-in demo, each account gets its own storage slot on the device, so two testers
 * sharing a computer don't see each other's entries. A new slot starts from the account's
 * fictional persona.
 */
import { useApp } from "@/lib/store";
import { personaById } from "@/services/auth/personas";

const PREFIX = "warrior-within";

function slotName(userId: number | null) {
  return userId === null ? `${PREFIX}:signed-out` : `${PREFIX}:user-${userId}`;
}

function slotExists(name: string): boolean {
  try {
    return localStorage.getItem(name) !== null;
  } catch {
    return false;
  }
}

/** The fictional persona's details, applied over the app's starting data. */
function personaState(personaId: string) {
  const persona = personaById(personaId);
  return {
    profile: persona.profile,
    allergies: persona.allergies,
    ahcccsId: persona.ahcccsId,
    bloodType: persona.bloodType,
  };
}

let currentSlot: string | null = null;

/** Switch the device store to this account's slot (or the signed-out slot). */
export async function switchDeviceSlot(userId: number | null, personaId: string) {
  const name = slotName(userId);
  if (name === currentSlot) return;
  currentSlot = name;
  const hadData = slotExists(name);
  useApp.persist.setOptions({ name });
  if (hadData) {
    await useApp.persist.rehydrate();
  } else {
    useApp.setState({ ...useApp.getInitialState(), ...personaState(personaId) });
  }
}

/** Replace only the persona details on this device (journal, goals and the rest are kept). */
export function applyPersonaOnDevice(personaId: string) {
  useApp.setState(personaState(personaId));
}

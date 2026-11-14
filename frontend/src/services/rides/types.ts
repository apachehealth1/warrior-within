/** Shared ride data types and the "storage plug" contract every backend implements. */
import type { RideRequest } from "@/lib/store";

export type RideStatus = "pending" | "accepted" | "declined";

export type SharedRide = Omit<RideRequest, "status"> & {
  id: string;
  status: RideStatus;
  createdAt: number;
  decidedAt?: number;
  company?: string;
  companyPhone?: string;
  driver?: string;
  vehicle?: string;
  pickupWindow?: string;
  declineReason?: string;
};

export type Mode = "connecting" | "shared" | "this-device";


/** A storage plug: anything that can list, create, update and clear rides. */
export type RideBackend = {
  subscribe(onRides: (rides: SharedRide[]) => void, onError: (message: string) => void): () => void;
  create(ride: SharedRide): Promise<void>;
  update(id: string, patch: Partial<SharedRide>): Promise<void>;
  removeAll(ids: string[]): Promise<void>;
};

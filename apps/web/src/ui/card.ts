import { race } from "@demo/api/race";

export const card = (km: number) => `Race: ${race(km).label}`;

import { distance } from "@demo/domain/distance";

export const race = (km: number) => ({ label: distance(km) });

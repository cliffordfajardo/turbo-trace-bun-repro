import { expect, test } from "bun:test";
import { race } from "@demo/api/race";

test("route", () => expect(race(25).label).toBe("25 km"));

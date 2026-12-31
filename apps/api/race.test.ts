import { expect, test } from "bun:test";
import { race } from "./race";

test("race", () => expect(race(10)).toEqual({ label: "10 km" }));

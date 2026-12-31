import { expect, test } from "vitest";
import { card } from "./card";

test("race card", () => expect(card(100)).toBe("Race: 100 km"));

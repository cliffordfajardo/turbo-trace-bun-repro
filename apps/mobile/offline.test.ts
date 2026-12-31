import { expect, test } from "bun:test";
import { offline } from "./offline";

test("offline", () => expect(offline(false)).toBe(true));

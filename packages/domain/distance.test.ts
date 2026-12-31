import { expect, test } from "bun:test";
import { distance } from "./distance";

test("distance", () => expect(distance(5)).toBe("5 km"));

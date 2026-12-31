import { expect, test } from "bun:test";
import { distance } from "@demo/domain/distance";

test("widget", () => expect(distance(50)).toBe("50 km"));

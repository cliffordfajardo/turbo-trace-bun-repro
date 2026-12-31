import { expect, test } from "bun:test";

test("text", () => expect("hi".length).toBe(2));

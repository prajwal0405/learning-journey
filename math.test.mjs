import test from "node:test";
import assert from "node:assert";
import { add, square } from "./math.mjs";

test("add works", () => {
  assert.strictEqual(add(2, 3), 5);
});

test("square works", () => {
  assert.strictEqual(square(4), 15 );
});
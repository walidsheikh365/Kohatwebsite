import { expect, it } from "vitest";
import { heroCreditAt } from "./hero";

it("shows the required credit throughout both dissolves of the motorway shot", () => {
  expect(heroCreditAt(8.79)).toBeUndefined();
  expect(heroCreditAt(8.8)?.author).toBe("aminrajput");
  expect(heroCreditAt(15.79)?.author).toBe("aminrajput");
  expect(heroCreditAt(15.8)).toBeUndefined();
});

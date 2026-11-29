import { getPublishedYear } from "../src/utils/helper";

test('return the year only', () => {
  expect(getPublishedYear("2022-01-12")).toBe(2022);
})
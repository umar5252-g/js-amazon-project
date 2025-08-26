import { formattingCurrency } from "../../scripts/utiles/money.js";

describe("Test Suite for formatting currency", () => {
  it("basic test", () => {
    expect(formattingCurrency(2095)).toEqual("20.95");
  });

  it("work with 0", () => {
    expect(formattingCurrency(0)).toEqual("0.00");
  });
  it("round up to the nearest cent ", () => {
    expect(formattingCurrency(2095.5)).toEqual("20.96");
  });
});

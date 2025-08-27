import { formattingCurrency } from "../../scripts/utiles/money.js";

if (formattingCurrency(2095) === "20.95") {
  console.log("passed");
} else {
  console.log("failed");
}

console.log("edge case ");
if (formattingCurrency(2000.5) === "20.01") {
  console.log("passed");
} else {
  console.log("failed");
}

console.log("test case for 0");

if (formattingCurrency(0) === "0.00") {
  console.log("passed");
} else {
  console.log("failed");
}

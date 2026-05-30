const { sum, myFunction } = require("./sum");

test("Add 1 +2 equal to 3 ", () => {
  expect(sum(1, 2)).toBe(3);
});

test("object assignment", () => {
  const data = { one: 1 };
  data["two"] = 2;
  expect(data).toEqual({ one: 1, two: 2 });
});

// any value except null and undefined is truthy or zero is falsy
test("null is falsy", () => {
  const data = null;
  expect(data).toBeFalsy();
});

test("1 is truthy", () => {
  const data = 1;
  expect(data).toBeTruthy();
});

test("throws on invalid  input", () => {
  expect(() => {
    myFunction("3");
  }).toThrow("Invalid input");
});

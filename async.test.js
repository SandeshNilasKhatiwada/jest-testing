const { fetchData, fetchDataPromise } = require("./async");

// testing callbacks
test("the data is peanut butter", (done) => {
  function callBack(data) {
    try {
      expect(data).toBe("peanut butter");
      done();
    } catch (error) {
      done(error);
    }
  }
  fetchData(callBack);
});

// promise-based testing rejected promise
test("the data is peanut butter", () => {
  return expect(fetchDataPromise()).rejects.toBe("peanut butter");
});

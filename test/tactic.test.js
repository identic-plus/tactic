/* global describe, it, expect */

const { Tactic } = require("../lib/tactic.js");

describe("Tactic", function () {
  describe("Tactic#authenticate", function () {
    const tactic = new Tactic();

    let error;

    before(async function () {
      try {
        await tactic.authenticate();
      } catch (err) {
        error = err;
      }
    });

    it("authenticate should throw error", function () {
      expect(error).to.be.an.instanceOf(Error);
      expect(error.message).to.equal(
        "Tactic#authenticate must be overridden by subclass"
      );
    });
  });

  describe("Tactic#success", function () {
    const tactic = new Tactic();

    let error;

    before(async function () {
      try {
        await tactic.success();
      } catch (err) {
        error = err;
      }
    });

    it("success should throw error", function () {
      expect(error).to.be.an.instanceOf(Error);
      expect(error.message).to.equal(
        "Tactic#success must be initialized before it is called"
      );
    });
  });

  describe("Tactic#fail", function () {
    const tactic = new Tactic();

    let error;

    before(function (done) {
      try {
        tactic.fail();
      } catch (err) {
        error = err;
      }
      done();
    });

    it("fail should throw error", function () {
      expect(error).to.be.an.instanceOf(Error);
      expect(error.message).to.equal(
        "Tactic#fail must be initialized before it is called"
      );
    });
  });

  describe("Tactic#redirect", function () {
    const tactic = new Tactic();

    let error;

    before(function (done) {
      try {
        tactic.redirect();
      } catch (err) {
        error = err;
      }
      done();
    });

    it("redirect should throw error", function () {
      expect(error).to.be.an.instanceOf(Error);
      expect(error.message).to.equal(
        "Tactic#redirect must be initialized before it is called"
      );
    });
  });

  describe("Tactic#pass", function () {
    const tactic = new Tactic();

    let error;

    before(function (done) {
      try {
        tactic.pass();
      } catch (err) {
        error = err;
      }
      done();
    });

    it("pass should throw error", function () {
      expect(error).to.be.an.instanceOf(Error);
      expect(error.message).to.equal(
        "Tactic#pass must be initialized before it is called"
      );
    });
  });

  describe("Tactic#error", function () {
    const tactic = new Tactic();

    let error;

    before(function (done) {
      try {
        tactic.error();
      } catch (err) {
        error = err;
      }
      done();
    });

    it("error should throw error", function () {
      expect(error).to.be.an.instanceOf(Error);
      expect(error.message).to.equal(
        "Tactic#error must be initialized before it is called"
      );
    });
  });
});

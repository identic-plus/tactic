/* global describe, it, expect */

const { Tactic, default: tac } = require("../lib/index.js");

describe("@identic-plus/tactic", function () {
  it("should export Tactic constructor directly from package", function () {
    expect(Tactic).to.be.a("function");
    expect(Tactic).to.equal(tac);
  });

  it("should export Tactic constructor", function () {
    expect(tac).to.be.a("function");
  });
});

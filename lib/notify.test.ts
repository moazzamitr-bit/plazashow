import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { hasNotifyErrors, normalizeContact, validateNotify } from "./notify.ts";

describe("validateNotify", () => {
  it("accepts a Persian mobile number with Persian digits", () => {
    const errors = validateNotify("نگار", "۰۹۱۲۳۴۵۶۷۸۹");
    assert.equal(hasNotifyErrors(errors), false);
    assert.equal(normalizeContact("۰۹۱۲ ۳۴۵-۶۷۸۹"), "09123456789");
  });

  it("accepts an email and a +98 mobile", () => {
    assert.equal(hasNotifyErrors(validateNotify("آرمین", "driver@example.com")), false);
    assert.equal(hasNotifyErrors(validateNotify("آرمین", "+989121234567")), false);
  });

  it("rejects a short name and an empty contact", () => {
    const errors = validateNotify("ا", "   ");
    assert.equal(errors.name !== undefined, true);
    assert.equal(errors.contact !== undefined, true);
  });

  it("rejects a malformed email and a short phone", () => {
    assert.equal(validateNotify("سارا", "not-an-email").contact !== undefined, true);
    assert.equal(validateNotify("سارا", "09123").contact !== undefined, true);
  });
});

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  allowContextLink,
  allowMainFrameNavigate,
  allowOpenExternalUrl,
} from "./navigationAllowlist.ts";

describe("navigation allowlist", () => {
  it("allows Messages/auth HTTPS and blocks file/javascript", () => {
    assert.equal(
      allowMainFrameNavigate("https://messages.google.com/web/"),
      true
    );
    assert.equal(allowMainFrameNavigate("https://photos.google.com/"), true);
    assert.equal(allowMainFrameNavigate("file:///tmp/x"), false);
    assert.equal(allowMainFrameNavigate("javascript:alert(1)"), false);
    assert.equal(allowMainFrameNavigate("https://evil.example/"), false);
    assert.equal(
      allowMainFrameNavigate("chrome-error://chromewebdata/"),
      true
    );
  });

  it("allows mailto and support HTTPS for openExternal", () => {
    assert.equal(allowOpenExternalUrl("mailto:a@b.c"), true);
    assert.equal(allowOpenExternalUrl("https://support.google.com/x"), true);
    assert.equal(allowOpenExternalUrl("https://voice.google.com/"), true);
    assert.equal(allowContextLink("https://messages.google.com/u/0"), true);
    assert.equal(allowOpenExternalUrl("http://messages.google.com"), false);
  });

  it("opens any HTTPS link externally (issue #21 message links)", () => {
    assert.equal(allowOpenExternalUrl("https://example.com/article"), true);
    assert.equal(
      allowOpenExternalUrl("https://news.ycombinator.com/item?id=1"),
      true
    );
    assert.equal(allowContextLink("https://example.org/"), true);
  });

  it("still blocks non-HTTPS and dangerous schemes for openExternal", () => {
    assert.equal(allowOpenExternalUrl("http://example.com/"), false);
    assert.equal(allowOpenExternalUrl("javascript:alert(1)"), false);
    assert.equal(allowOpenExternalUrl("file:///C:/Windows/system.ini"), false);
    assert.equal(allowOpenExternalUrl("not a url"), false);
    assert.equal(allowOpenExternalUrl(""), false);
  });

  it("keeps main-frame navigation limited to Google hosts", () => {
    assert.equal(allowMainFrameNavigate("https://example.com/"), false);
    assert.equal(allowMainFrameNavigate("https://evil.example/"), false);
  });
});

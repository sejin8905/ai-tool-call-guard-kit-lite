import { describe, expect, it } from "vitest";
import { z } from "zod";
import { createLiteToolGuard } from "../src/index.js";

describe("createLiteToolGuard", () => {
  it("allows a known low-risk tool", () => {
    const guard = createLiteToolGuard([
      { name: "search_docs", risk: "low", schema: z.object({ query: z.string() }) }
    ]);

    const result = guard.evaluate({
      id: "call_1",
      name: "search_docs",
      arguments: { query: "billing" }
    });

    expect(result.status).toBe("allowed");
  });

  it("denies unknown tools", () => {
    const guard = createLiteToolGuard([]);
    const result = guard.evaluate({
      id: "call_2",
      name: "wire_money",
      arguments: {}
    });

    expect(result.status).toBe("denied");
  });

  it("requires approval for high-risk tools", () => {
    const guard = createLiteToolGuard([
      { name: "send_email", risk: "high", schema: z.object({ to: z.string().email() }) }
    ]);

    const result = guard.evaluate({
      id: "call_3",
      name: "send_email",
      arguments: { to: "customer@example.com" }
    });

    expect(result.status).toBe("requires_approval");
  });

  it("denies duplicate call ids", () => {
    const guard = createLiteToolGuard([
      { name: "search_docs", risk: "low", schema: z.object({ query: z.string() }) }
    ]);

    guard.evaluate({ id: "call_4", name: "search_docs", arguments: { query: "one" } });
    const result = guard.evaluate({ id: "call_4", name: "search_docs", arguments: { query: "two" } });

    expect(result.status).toBe("denied");
  });

  it("denies malformed JSON string arguments", () => {
    const guard = createLiteToolGuard([
      { name: "search_docs", risk: "low", schema: z.object({ query: z.string() }) }
    ]);

    const result = guard.evaluate({
      id: "call_5",
      name: "search_docs",
      arguments: "{not-json"
    });

    expect(result.status).toBe("denied");
    expect(result.reason).toContain("not valid JSON");
  });
});

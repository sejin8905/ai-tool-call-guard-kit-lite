import { z } from "zod";

export type LiteDecision = "allowed" | "denied" | "requires_approval";

export type LiteTool = {
  name: string;
  schema: z.ZodTypeAny;
  risk: "low" | "medium" | "high";
};

export type LiteToolCall = {
  id?: string;
  name: string;
  arguments?: unknown;
};

export function createLiteToolGuard(tools: LiteTool[]) {
  const registry = new Map(tools.map((tool) => [tool.name, tool]));
  const seenIds = new Set<string>();

  return {
    evaluate(call: LiteToolCall): {
      status: LiteDecision;
      reason: string;
      parsedArguments?: unknown;
    } {
      if (!call.id) {
        return { status: "denied", reason: "Missing tool call id." };
      }

      if (seenIds.has(call.id)) {
        return { status: "denied", reason: "Duplicate tool call id." };
      }
      seenIds.add(call.id);

      const tool = registry.get(call.name);
      if (!tool) {
        return { status: "denied", reason: `Unknown tool: ${call.name}` };
      }

      let args: unknown = call.arguments ?? {};
      if (typeof call.arguments === "string") {
        try {
          args = JSON.parse(call.arguments);
        } catch {
          return {
            status: "denied",
            reason: "Tool arguments are a string, but not valid JSON."
          };
        }
      }

      const validated = tool.schema.safeParse(args);
      if (!validated.success) {
        return {
          status: "denied",
          reason: "Tool arguments failed validation."
        };
      }

      if (tool.risk === "high") {
        return {
          status: "requires_approval",
          reason: "High-risk tool call requires approval.",
          parsedArguments: validated.data
        };
      }

      return {
        status: "allowed",
        reason: "Tool call passed Lite guard checks.",
        parsedArguments: validated.data
      };
    }
  };
}

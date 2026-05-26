import { z } from "zod";
import { createLiteToolGuard } from "../src/index.js";

const guard = createLiteToolGuard([
  {
    name: "search_docs",
    risk: "low",
    schema: z.object({
      query: z.string().min(2)
    })
  },
  {
    name: "send_email",
    risk: "high",
    schema: z.object({
      to: z.string().email(),
      subject: z.string(),
      body: z.string()
    })
  }
]);

console.log(guard.evaluate({
  id: "call_001",
  name: "search_docs",
  arguments: { query: "refund policy" }
}));

console.log(guard.evaluate({
  id: "call_002",
  name: "send_email",
  arguments: {
    to: "customer@example.com",
    subject: "Follow up",
    body: "Here is a customer-facing message."
  }
}));

import { initBotId } from "botid/client/core";

// Vercel BotID: an invisible check the browser completes before it calls a protected route.
// Every route listed here must call checkBotId() on the server with the same check level
// (src/lib/formRelay.ts), and every route that calls checkBotId() must be listed here, or real
// visitors get flagged as bots. "basic" is the free level on every Vercel plan.
initBotId({
  protect: [{ path: "/api/contact", method: "POST", advancedOptions: { checkLevel: "basic" } }],
});

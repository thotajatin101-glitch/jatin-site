import { defineConfig, bindings } from "cf/config";

/* The CONTACT phone posts here; the Worker emails it to Jatin. The send binding is locked to one destination,
   so the Worker can never be used to mail anyone else. That address must be verified in Email Routing. */
export default defineConfig({
  worker: {
    name: "jatin-contact-mail",
    entrypoint: "./src/index.ts",
    compatibilityDate: "2026-10-01",
    /* its own hostname on his zone; no workers.dev */
    domains: ["contact.thotahub.in"],
    env: {
      EMAIL: bindings.sendEmail({ destinationAddress: "thotajatin.work@gmail.com" }),
      FROM: bindings.text("contact@mail.thotahub.in"),
      /* 2026-11-28, security pass: nothing capped how often anyone could post, and a script can fake the Origin.
         Two limits: per visitor, and for the whole form, so even many addresses can't flood his inbox */
      PER_IP: bindings.rateLimit({ namespace: "1101", simple: { limit: 2, period: 60 } }),
      ALL: bindings.rateLimit({ namespace: "1102", simple: { limit: 6, period: 60 } }),
    },
  },
});

import { defineEnvVars } from "@sveltejs/kit/env";

export const variables = defineEnvVars({
    PUBLIC_TURNSTILE_SITE_KEY: { public: true, static: true },
    TURNSTILE_SECRET_KEY: { static: true },
});

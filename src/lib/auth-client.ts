import { createAuthClient } from "better-auth/react";
import { twoFactorClient,usernameClient,magicLinkClient,emailOTPClient,adminClient,multiSessionClient,lastLoginMethodClient } from "better-auth/client/plugins";

export const authClient = createAuthClient({
    baseURL: process.env.BETTER_AUTH_URL,
    plugins: [
        twoFactorClient(),
        usernameClient(),
        magicLinkClient(),
        emailOTPClient(),
        adminClient(),
        multiSessionClient(),
        lastLoginMethodClient()
    ]
});
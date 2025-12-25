var dO0 = O(() => {
    c1();
    V2();
    I$();
    VK1();
    sCA();
    mO0 = l(JA(), 1), yZ7 = {
        type: "local-jsx",
        name: "upgrade",
        description: "Upgrade to Max for higher rate limits and more Opus",
        isEnabled: () => !process.env.DISABLE_UPGRADE_COMMAND && !ty() && O6() !== "enterprise",
        isHidden: !1,
        async call(A, Q) {
            try {
                if (zB()) {
                    let G = d6(),
                        Z = !1;
                    if (G?.subscriptionType && G?.rateLimitTier) Z = G.subscriptionType === "max" && G.rateLimitTier === "default_claude_max_20x";
                    else if (G?.accessToken) {
                        let Y = await a5A(G.accessToken);
                        Z = Y?.organization?.organization_type === "claude_max" && Y?.organization?.rate_limit_tier === "default_claude_max_20x"
                    }
                    if (Z) return setTimeout(() => {
                        A("You are already on the highest Max subscription plan. For additional usage, run /login to switch to an API usage-billed account.")
                    }, 0), null
                }
                return await F5("https://claude.ai/upgrade/max"), mO0.createElement(HkA, {
                    startingMessage: "Starting new login following /upgrade. Exit with Ctrl-C to use existing account.",
                    onDone: (G) => {
                        Q.onChangeAPIKey(), A(G ? "Login successful" : "Login interrupted")
                    }
                })
            } catch (B) {
                t(B), setTimeout(() => {
                    A("Failed to open browser. Please visit https://claude.ai/upgrade/max to upgrade.")
                }, 0)
            }
            return null
        },
        userFacingName() {
            return "upgrade"
        }
    }, BfA = yZ7
});


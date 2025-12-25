var V2 = O(() => {
    FQ();
    DB();
    u6();
    e2();
    AcA();
    c1();
    Q0();
    m6();
    GcA();
    QIQ();
    AN();
    XcA();
    pj();
    HQ();
    AB();
    rCA();
    o0();
    Sm1();
    N0();
    WK();
    Ng1();
    xqA();
    qsQ = l(spA(), 1), NsQ = l(Le(), 1);
    vqA = MO1((A) => {
        let Q = yqA();
        if (!Q) return null;
        if (OsQ()) {
            if (!uZ(!0) && !A) {
                let G = Error(`Security: apiKeyHelper executed before workspace trust is confirmed. If you see this message, post in ${{ISSUES_EXPLAINER:"report the issue at https://github.com/anthropics/claude-code/issues",PACKAGE_URL:"@anthropic-ai/claude-code",README_URL:"https://code.claude.com/docs/en/overview",VERSION:"2.0.76",FEEDBACK_CHANNEL:"https://github.com/anthropics/claude-code/issues",BUILD_TIME:"2025-12-22T23:56:12Z"}.FEEDBACK_CHANNEL}.`);
                OO("apiKeyHelper invoked before trust check", G), qsQ.captureException(G), n("tengu_apiKeyHelper_missing_trust11", {})
            }
        }
        try {
            let B = xZ(Q)?.toString().trim();
            if (!B) throw Error("apiKeyHelper did not return a valid value");
            return B
        } catch (B) {
            let G = V1.red("Error getting API key from apiKeyHelper (in settings or ~/.claude.json):");
            if (B instanceof Error && "stderr" in B) console.error(G, String(B.stderr));
            else if (B instanceof Error) console.error(G, B.message);
            else console.error(G, B);
            return " "
        }
    }, h_8());
    X1A = MO1(async () => {
        let A = await u_8(),
            Q = await d_8();
        if (A || Q) await $sQ();
        return Q
    }, g_8);
    kqA = W0(() => {
        if (process.platform === "darwin") {
            let Q = tc();
            try {
                let B = xZ(`security find-generic-password -a $USER -w -s "${Q}"`);
                if (B) return {
                    key: B,
                    source: "/login managed key"
                }
            } catch (B) {
                t(B)
            }
        }
        let A = b1();
        if (!A.primaryApiKey) return null;
        return {
            key: A.primaryApiKey,
            source: "/login managed key"
        }
    });
    d6 = W0(() => {
        if (process.env.CLAUDE_CODE_OAUTH_TOKEN) return {
            accessToken: process.env.CLAUDE_CODE_OAUTH_TOKEN,
            refreshToken: null,
            expiresAt: null,
            scopes: ["user:inference"],
            subscriptionType: null,
            rateLimitTier: null
        };
        let A = yO1();
        if (A) return {
            accessToken: A,
            refreshToken: null,
            expiresAt: null,
            scopes: ["user:inference"],
            subscriptionType: null,
            rateLimitTier: null
        };
        try {
            let G = tq().read()?.claudeAiOauth;
            if (!G?.accessToken) return null;
            return G
        } catch (Q) {
            return t(Q), null
        }
    })
});

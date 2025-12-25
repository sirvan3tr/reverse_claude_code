async function hJ7() {
    let A = jA(),
        Q = [],
        B = eb(K6A(), ".claude", "local");
    if (Hg()) Q.push({
        type: "npm-local",
        path: B
    });
    let G = ["@anthropic-ai/claude-code"];
    if ({
            ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
            PACKAGE_URL: "@anthropic-ai/claude-code",
            README_URL: "https://code.claude.com/docs/en/overview",
            VERSION: "2.0.76",
            FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
            BUILD_TIME: "2025-12-22T23:56:12Z"
        }.PACKAGE_URL && {
            ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
            PACKAGE_URL: "@anthropic-ai/claude-code",
            README_URL: "https://code.claude.com/docs/en/overview",
            VERSION: "2.0.76",
            FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
            BUILD_TIME: "2025-12-22T23:56:12Z"
        }.PACKAGE_URL !== "@anthropic-ai/claude-code") G.push({
        ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
        PACKAGE_URL: "@anthropic-ai/claude-code",
        README_URL: "https://code.claude.com/docs/en/overview",
        VERSION: "2.0.76",
        FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
        BUILD_TIME: "2025-12-22T23:56:12Z"
    }.PACKAGE_URL);
    let Z = await WQ("npm", ["-g", "config", "get", "prefix"]);
    if (Z.code === 0 && Z.stdout) {
        let X = Z.stdout.trim(),
            I = kQ() === "windows",
            W = I ? eb(X, "claude") : eb(X, "bin", "claude");
        if (A.existsSync(W)) {
            let K = !1;
            try {
                if (A.realpathSync(W).includes("/Caskroom/")) K = NW1()
            } catch {}
            if (!K) Q.push({
                type: "npm-global",
                path: W
            })
        } else
            for (let K of G) {
                let V = I ? eb(X, "node_modules", K) : eb(X, "lib", "node_modules", K);
                if (A.existsSync(V)) Q.push({
                    type: "npm-global-orphan",
                    path: V
                })
            }
    }
    let Y = eb(K6A(), ".local", "bin", "claude");
    if (A.existsSync(Y)) Q.push({
        type: "native",
        path: Y
    });
    if (b1().installMethod === "native") {
        let X = eb(K6A(), ".local", "share", "claude");
        if (A.existsSync(X) && !Q.some((I) => I.type === "native")) Q.push({
            type: "native",
            path: X
        })
    }
    return Q
}


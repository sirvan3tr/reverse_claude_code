async function pvA() {
    let A = [],
        Q = [],
        B = 0,
        G = await Fp2("@anthropic-ai/claude-code");
    if (G.success) {
        if (B++, G.warning) Q.push(G.warning)
    } else if (G.error) A.push(G.error);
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
        }.PACKAGE_URL !== "@anthropic-ai/claude-code") {
        let J = await Fp2({
            ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
            PACKAGE_URL: "@anthropic-ai/claude-code",
            README_URL: "https://code.claude.com/docs/en/overview",
            VERSION: "2.0.76",
            FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
            BUILD_TIME: "2025-12-22T23:56:12Z"
        }.PACKAGE_URL);
        if (J.success) {
            if (B++, J.warning) Q.push(J.warning)
        } else if (J.error) A.push(J.error)
    }
    let Z = jA(),
        Y = _W(Ep2(), ".claude", "local");
    if (Z.existsSync(Y)) try {
        Z.rmSync(Y, {
            recursive: !0,
            force: !0
        }), B++, k(`Removed local installation at ${Y}`)
    } catch (J) {
        A.push(`Failed to remove ${Y}: ${J}`), k(`Failed to remove local installation: ${J}`, {
            level: "error"
        })
    }
    return {
        removed: B,
        errors: A,
        warnings: Q
    }
}

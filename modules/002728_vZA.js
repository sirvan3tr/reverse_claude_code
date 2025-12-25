async function vZA(A, Q) {
    try {
        if (!await n_8()) return "install_failed";
        let B = Q ? Q : A === "stable" ? "stable" : "latest",
            G = await g6("npm", ["install", `${{ISSUES_EXPLAINER:"report the issue at https://github.com/anthropics/claude-code/issues",PACKAGE_URL:"@anthropic-ai/claude-code",README_URL:"https://code.claude.com/docs/en/overview",VERSION:"2.0.76",FEEDBACK_CHANNEL:"https://github.com/anthropics/claude-code/issues",BUILD_TIME:"2025-12-22T23:56:12Z"}.PACKAGE_URL}@${B}`], {
                cwd: zi,
                maxBuffer: 1e6
            });
        if (G.code !== 0) return t(Error(`Failed to install Claude CLI package: ${G.stderr}`)), G.code === 190 ? "in_progress" : "install_failed";
        return d0((Z) => ({
            ...Z,
            installMethod: "local"
        })), "success"
    } catch (B) {
        return t(B instanceof Error ? B : Error(String(B))), "install_failed"
    }
}


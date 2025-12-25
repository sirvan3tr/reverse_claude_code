async function I4A(A) {
    let Q = r9();
    setTimeout(() => Q.abort(), 5000);
    let B = A === "stable" ? "stable" : "latest",
        G = await WQ("npm", ["view", `${{ISSUES_EXPLAINER:"report the issue at https://github.com/anthropics/claude-code/issues",PACKAGE_URL:"@anthropic-ai/claude-code",README_URL:"https://code.claude.com/docs/en/overview",VERSION:"2.0.76",FEEDBACK_CHANNEL:"https://github.com/anthropics/claude-code/issues",BUILD_TIME:"2025-12-22T23:56:12Z"}.PACKAGE_URL}@${B}`, "version", "--prefer-online"], {
            abortSignal: Q.signal
        });
    if (G.code !== 0) {
        if (k(`npm view failed with code ${G.code}`), G.stderr) k(`npm stderr: ${G.stderr.trim()}`);
        else k("npm stderr: (empty)");
        if (G.stdout) k(`npm stdout: ${G.stdout.trim()}`);
        return null
    }
    return G.stdout.trim()
}

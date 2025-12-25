async function sD9() {
    n("tengu_update_check", {}), h9(`Current version: ${{ISSUES_EXPLAINER:"report the issue at https://github.com/anthropics/claude-code/issues",PACKAGE_URL:"@anthropic-ai/claude-code",README_URL:"https://code.claude.com/docs/en/overview",VERSION:"2.0.76",FEEDBACK_CHANNEL:"https://github.com/anthropics/claude-code/issues",BUILD_TIME:"2025-12-22T23:56:12Z"}.VERSION}
`);
    let A = v5()?.autoUpdatesChannel ?? "latest";
    h9(`Checking for updates...
`), k("update: Starting update check"), k("update: Running diagnostic");
    let Q = await n4A();
    if (k(`update: Installation type: ${Q.installationType}`), k(`update: Config install method: ${Q.configInstallMethod}`), Q.multipleInstallations.length > 1) {
        h9(`
`), h9(V1.yellow("Warning: Multiple installations found") + `
`);
        for (let W of Q.multipleInstallations) {
            let K = Q.installationType === W.type ? " (currently running)" : "";
            h9(`- ${W.type} at ${W.path}${K}
`)
        }
    }
    if (Q.warnings.length > 0) {
        h9(`
`);
        for (let W of Q.warnings) k(`update: Warning detected: ${W.issue}`), k(`update: Showing warning: ${W.issue}`), h9(V1.yellow(`Warning: ${W.issue}
`)), h9(V1.bold(`Fix: ${W.fix}
`))
    }
    let B = b1();
    if (!B.installMethod && Q.installationType !== "package-manager") {
        h9(`
`), h9(`Updating configuration to track installation method...
`);
        let W = "unknown";
        switch (Q.installationType) {
            case "npm-local":
                W = "local";
                break;
            case "native":
                W = "native";
                break;
            case "npm-global":
                W = "global";
                break;
            default:
                W = "unknown"
        }
        d0((K) => ({
            ...K,
            installMethod: W
        })), h9(`Installation method set to: ${W}
`)
    }
    if (Q.installationType === "development") h9(`
`), h9(V1.yellow("Warning: Cannot update development build") + `
`), await j8(1);
    if (Q.installationType === "package-manager") {
        let W = WDA();
        if (h9(`
`), W === "homebrew") {
            h9(`Claude is managed by Homebrew.
`);
            let K = await I4A(A);
            if (K && !rD9.gte({
                    ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
                    PACKAGE_URL: "@anthropic-ai/claude-code",
                    README_URL: "https://code.claude.com/docs/en/overview",
                    VERSION: "2.0.76",
                    FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
                    BUILD_TIME: "2025-12-22T23:56:12Z"
                }.VERSION, K, {
                    loose: !0
                })) h9(`Update available: ${{ISSUES_EXPLAINER:"report the issue at https://github.com/anthropics/claude-code/issues",PACKAGE_URL:"@anthropic-ai/claude-code",README_URL:"https://code.claude.com/docs/en/overview",VERSION:"2.0.76",FEEDBACK_CHANNEL:"https://github.com/anthropics/claude-code/issues",BUILD_TIME:"2025-12-22T23:56:12Z"}.VERSION} → ${K}
`), h9(`
`), h9(`To update, run:
`), h9(V1.bold("  brew upgrade claude-code") + `
`);
            else h9(`Claude is up to date!
`)
        } else h9(`Claude is managed by a package manager.
`), h9(`Please use your package manager to update.
`);
        await j8(0)
    }
    if (B.installMethod && Q.configInstallMethod !== "not set" && Q.installationType !== "package-manager") {
        let {
            installationType: W,
            configInstallMethod: K
        } = Q, H = {
            "npm-local": "local",
            "npm-global": "global",
            native: "native",
            development: "development",
            unknown: "unknown"
        } [W] || W;
        if (H !== K && K !== "unknown") h9(`
`), h9(V1.yellow("Warning: Configuration mismatch") + `
`), h9(`Config expects: ${K} installation
`), h9(`Currently running: ${W}
`), h9(V1.yellow(`Updating the ${W} installation you are currently using`) + `
`), d0((D) => ({
            ...D,
            installMethod: H
        })), h9(`Config updated to reflect current installation method: ${H}
`)
    }
    if (Q.installationType === "native") {
        k("update: Detected native installation, using native updater");
        try {
            let W = await Tb(A);
            if (W.lockFailed) {
                let K = W.lockHolderPid ? ` (PID ${W.lockHolderPid})` : "";
                h9(V1.yellow(`Another Claude process${K} is currently running. Please try again in a moment.`) + `
`), await j8(0)
            }
            if (!W.latestVersion) process.stderr.write(`Failed to check for updates
`), await j8(1);
            if (W.latestVersion === {
                    ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
                    PACKAGE_URL: "@anthropic-ai/claude-code",
                    README_URL: "https://code.claude.com/docs/en/overview",
                    VERSION: "2.0.76",
                    FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
                    BUILD_TIME: "2025-12-22T23:56:12Z"
                }.VERSION) h9(V1.green(`Claude Code is up to date (${{ISSUES_EXPLAINER:"report the issue at https://github.com/anthropics/claude-code/issues",PACKAGE_URL:"@anthropic-ai/claude-code",README_URL:"https://code.claude.com/docs/en/overview",VERSION:"2.0.76",FEEDBACK_CHANNEL:"https://github.com/anthropics/claude-code/issues",BUILD_TIME:"2025-12-22T23:56:12Z"}.VERSION})`) + `
`);
            else h9(V1.green(`Successfully updated from ${{ISSUES_EXPLAINER:"report the issue at https://github.com/anthropics/claude-code/issues",PACKAGE_URL:"@anthropic-ai/claude-code",README_URL:"https://code.claude.com/docs/en/overview",VERSION:"2.0.76",FEEDBACK_CHANNEL:"https://github.com/anthropics/claude-code/issues",BUILD_TIME:"2025-12-22T23:56:12Z"}.VERSION} to version ${W.latestVersion}`) + `
`);
            await j8(0)
        } catch (W) {
            process.stderr.write(`Error: Failed to install native update
`), process.stderr.write(String(W) + `
`), process.stderr.write(`Try running "claude doctor" for diagnostics
`), await j8(1)
        }
    }
    if (B.installMethod !== "native") mvA();
    k("update: Checking npm registry for latest version"), k(`update: Package URL: ${{ISSUES_EXPLAINER:"report the issue at https://github.com/anthropics/claude-code/issues",PACKAGE_URL:"@anthropic-ai/claude-code",README_URL:"https://code.claude.com/docs/en/overview",VERSION:"2.0.76",FEEDBACK_CHANNEL:"https://github.com/anthropics/claude-code/issues",BUILD_TIME:"2025-12-22T23:56:12Z"}.PACKAGE_URL}`);
    let G = A === "stable" ? "stable" : "latest",
        Z = `npm view ${{ISSUES_EXPLAINER:"report the issue at https://github.com/anthropics/claude-code/issues",PACKAGE_URL:"@anthropic-ai/claude-code",README_URL:"https://code.claude.com/docs/en/overview",VERSION:"2.0.76",FEEDBACK_CHANNEL:"https://github.com/anthropics/claude-code/issues",BUILD_TIME:"2025-12-22T23:56:12Z"}.PACKAGE_URL}@${G} version`;
    k(`update: Running: ${Z}`);
    let Y = await I4A(A);
    if (k(`update: Latest version from npm: ${Y||"FAILED"}`), !Y) {
        if (k("update: Failed to get latest version from npm registry"), process.stderr.write(V1.red("Failed to check for updates") + `
`), process.stderr.write(`Unable to fetch latest version from npm registry
`), process.stderr.write(`
`), process.stderr.write(`Possible causes:
`), process.stderr.write(`  • Network connectivity issues
`), process.stderr.write(`  • npm registry is unreachable
`), process.stderr.write(`  • Corporate proxy/firewall blocking npm
`), {
                ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
                PACKAGE_URL: "@anthropic-ai/claude-code",
                README_URL: "https://code.claude.com/docs/en/overview",
                VERSION: "2.0.76",
                FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
                BUILD_TIME: "2025-12-22T23:56:12Z"
            }.PACKAGE_URL && !{
                ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
                PACKAGE_URL: "@anthropic-ai/claude-code",
                README_URL: "https://code.claude.com/docs/en/overview",
                VERSION: "2.0.76",
                FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
                BUILD_TIME: "2025-12-22T23:56:12Z"
            }.PACKAGE_URL.startsWith("@anthropic")) process.stderr.write(`  • Internal/development build not published to npm
`);
        process.stderr.write(`
`), process.stderr.write(`Try:
`), process.stderr.write(`  • Check your internet connection
`), process.stderr.write(`  • Run with --debug flag for more details
`);
        let W = {
            ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
            PACKAGE_URL: "@anthropic-ai/claude-code",
            README_URL: "https://code.claude.com/docs/en/overview",
            VERSION: "2.0.76",
            FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
            BUILD_TIME: "2025-12-22T23:56:12Z"
        }.PACKAGE_URL || "@anthropic-ai/claude-code";
        process.stderr.write(`  • Manually check: npm view ${W} version
`), process.stderr.write(`  • Check if you need to login: npm whoami
`), await j8(1)
    }
    if (Y === {
            ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
            PACKAGE_URL: "@anthropic-ai/claude-code",
            README_URL: "https://code.claude.com/docs/en/overview",
            VERSION: "2.0.76",
            FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
            BUILD_TIME: "2025-12-22T23:56:12Z"
        }.VERSION) h9(V1.green(`Claude Code is up to date (${{ISSUES_EXPLAINER:"report the issue at https://github.com/anthropics/claude-code/issues",PACKAGE_URL:"@anthropic-ai/claude-code",README_URL:"https://code.claude.com/docs/en/overview",VERSION:"2.0.76",FEEDBACK_CHANNEL:"https://github.com/anthropics/claude-code/issues",BUILD_TIME:"2025-12-22T23:56:12Z"}.VERSION})`) + `
`), await j8(0);
    h9(`New version available: ${Y} (current: ${{ISSUES_EXPLAINER:"report the issue at https://github.com/anthropics/claude-code/issues",PACKAGE_URL:"@anthropic-ai/claude-code",README_URL:"https://code.claude.com/docs/en/overview",VERSION:"2.0.76",FEEDBACK_CHANNEL:"https://github.com/anthropics/claude-code/issues",BUILD_TIME:"2025-12-22T23:56:12Z"}.VERSION})
`), h9(`Installing update...
`);
    let J = !1,
        X = "";
    switch (Q.installationType) {
        case "npm-local":
            J = !0, X = "local";
            break;
        case "npm-global":
            J = !1, X = "global";
            break;
        case "unknown": {
            let W = Hg();
            J = W, X = W ? "local" : "global", h9(V1.yellow("Warning: Could not determine installation type") + `
`), h9(`Attempting ${X} update based on file detection...
`);
            break
        }
        default:
            process.stderr.write(`Error: Cannot update ${Q.installationType} installation
`), await j8(1)
    }
    h9(`Using ${X} installation update method...
`), k(`update: Update method determined: ${X}`), k(`update: useLocalUpdate: ${J}`);
    let I;
    if (J) k("update: Calling installOrUpdateClaudePackage() for local update"), I = await vZA(A);
    else k("update: Calling installGlobalPackage() for global update"), I = await IDA();
    switch (k(`update: Installation status: ${I}`), I) {
        case "success":
            h9(V1.green(`Successfully updated from ${{ISSUES_EXPLAINER:"report the issue at https://github.com/anthropics/claude-code/issues",PACKAGE_URL:"@anthropic-ai/claude-code",README_URL:"https://code.claude.com/docs/en/overview",VERSION:"2.0.76",FEEDBACK_CHANNEL:"https://github.com/anthropics/claude-code/issues",BUILD_TIME:"2025-12-22T23:56:12Z"}.VERSION} to version ${Y}`) + `
`);
            break;
        case "no_permissions":
            if (process.stderr.write(`Error: Insufficient permissions to install update
`), J) process.stderr.write(`Try manually updating with:
`), process.stderr.write(`  cd ~/.claude/local && npm update ${{ISSUES_EXPLAINER:"report the issue at https://github.com/anthropics/claude-code/issues",PACKAGE_URL:"@anthropic-ai/claude-code",README_URL:"https://code.claude.com/docs/en/overview",VERSION:"2.0.76",FEEDBACK_CHANNEL:"https://github.com/anthropics/claude-code/issues",BUILD_TIME:"2025-12-22T23:56:12Z"}.PACKAGE_URL}
`);
            else process.stderr.write(`Try running with sudo or fix npm permissions
`), process.stderr.write(`Or consider using native installation with: claude install
`);
            await j8(1);
            break;
        case "install_failed":
            if (process.stderr.write(`Error: Failed to install update
`), J) process.stderr.write(`Try manually updating with:
`), process.stderr.write(`  cd ~/.claude/local && npm update ${{ISSUES_EXPLAINER:"report the issue at https://github.com/anthropics/claude-code/issues",PACKAGE_URL:"@anthropic-ai/claude-code",README_URL:"https://code.claude.com/docs/en/overview",VERSION:"2.0.76",FEEDBACK_CHANNEL:"https://github.com/anthropics/claude-code/issues",BUILD_TIME:"2025-12-22T23:56:12Z"}.PACKAGE_URL}
`);
            else process.stderr.write(`Or consider using native installation with: claude install
`);
            await j8(1);
            break;
        case "in_progress":
            process.stderr.write(`Error: Another instance is currently performing an update
`), process.stderr.write(`Please wait and try again later
`), await j8(1);
            break
    }
    await j8(0)
}

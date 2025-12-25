async function n4A() {
    let A = await Bs(),
        Q = {
            ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
            PACKAGE_URL: "@anthropic-ai/claude-code",
            README_URL: "https://code.claude.com/docs/en/overview",
            VERSION: "2.0.76",
            FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
            BUILD_TIME: "2025-12-22T23:56:12Z"
        }.VERSION ? {
            ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
            PACKAGE_URL: "@anthropic-ai/claude-code",
            README_URL: "https://code.claude.com/docs/en/overview",
            VERSION: "2.0.76",
            FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
            BUILD_TIME: "2025-12-22T23:56:12Z"
        }.VERSION : "unknown",
        B = await fJ7(),
        G = AvA(),
        Z = await hJ7(),
        Y = gJ7(A);
    if (Y.push(...uJ7()), A === "native") {
        let D = Z.filter((E) => E.type === "npm-global" || E.type === "npm-global-orphan" || E.type === "npm-local"),
            F = kQ() === "windows";
        for (let E of D)
            if (E.type === "npm-global") {
                let z = "npm -g uninstall @anthropic-ai/claude-code";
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
                    }.PACKAGE_URL !== "@anthropic-ai/claude-code") z += ` && npm -g uninstall ${{ISSUES_EXPLAINER:"report the issue at https://github.com/anthropics/claude-code/issues",PACKAGE_URL:"@anthropic-ai/claude-code",README_URL:"https://code.claude.com/docs/en/overview",VERSION:"2.0.76",FEEDBACK_CHANNEL:"https://github.com/anthropics/claude-code/issues",BUILD_TIME:"2025-12-22T23:56:12Z"}.PACKAGE_URL}`;
                Y.push({
                    issue: `Leftover npm global installation at ${E.path}`,
                    fix: `Run: ${z}`
                })
            } else if (E.type === "npm-global-orphan") Y.push({
            issue: `Orphaned npm global package at ${E.path}`,
            fix: F ? `Run: rmdir /s /q "${E.path}"` : `Run: rm -rf ${E.path}`
        });
        else if (E.type === "npm-local") Y.push({
            issue: `Leftover npm local installation at ${E.path}`,
            fix: F ? `Run: rmdir /s /q "${E.path}"` : `Run: rm -rf ${E.path}`
        })
    }
    let X = b1().installMethod || "not set",
        I = null;
    if (A === "npm-global") {
        if (I = (await LM0()).hasPermissions, !I && !rDA()) Y.push({
            issue: "Insufficient permissions for auto-updates",
            fix: "Do one of: (1) Re-install node without sudo, or (2) Use `claude install` for native installation"
        })
    }
    let W = Fp0(),
        K = {
            working: W.working ?? !0,
            mode: W.mode,
            systemPath: W.mode === "system" ? W.path : null
        },
        V = A === "package-manager" ? WDA() : void 0;
    return {
        installationType: A,
        version: Q,
        installationPath: B,
        invokedBinary: G,
        configInstallMethod: X,
        autoUpdates: (() => {
            let D = rDA();
            return D ? `disabled (${D})` : "enabled"
        })(),
        hasUpdatePermissions: I,
        multipleInstallations: Z,
        warnings: Y,
        packageManager: V,
        ripgrepStatus: K
    }
}

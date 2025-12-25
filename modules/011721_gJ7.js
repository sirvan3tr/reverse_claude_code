function gJ7(A) {
    let Q = [],
        B = b1();
    if (A === "development") return Q;
    if (A === "native") {
        let J = (process.env.PATH || "").split(bJ7),
            X = K6A(),
            I = eb(X, ".local", "bin"),
            W = I;
        if (kQ() === "windows") W = I.split(DfA.sep).join(HfA.sep);
        if (!J.some((V) => {
                let H = V;
                if (kQ() === "windows") H = V.split(DfA.sep).join(HfA.sep);
                return H === W || V === "~/.local/bin" || V === "$HOME/.local/bin"
            }))
            if (kQ() === "windows") {
                let H = I.split(HfA.sep).join(DfA.sep);
                Q.push({
                    issue: `Native installation exists but ${H} is not in your PATH`,
                    fix: "Add it by opening: System Properties → Environment Variables → Edit User PATH → New → Add the path above. Then restart your terminal."
                })
            } else {
                let H = kZA(),
                    F = er()[H],
                    E = F ? F.replace(K6A(), "~") : "your shell config file";
                Q.push({
                    issue: "Native installation exists but ~/.local/bin is not in your PATH",
                    fix: `Run: echo 'export PATH="$HOME/.local/bin:$PATH"' >> ${E} then open a new terminal or run: source ${E}`
                })
            }
    }
    if (!F0(process.env.DISABLE_INSTALLATION_CHECKS)) {
        if (A === "npm-local" && B.installMethod !== "local") Q.push({
            issue: `Running from local installation but config install method is '${B.installMethod}'`,
            fix: "Consider using native installation: claude install"
        });
        if (A === "native" && B.installMethod !== "native") Q.push({
            issue: `Running native installation but config install method is '${B.installMethod}'`,
            fix: "Run claude install to update configuration"
        })
    }
    if (A === "npm-global" && Hg()) Q.push({
        issue: "Local installation exists but not being used",
        fix: "Consider using native installation: claude install"
    });
    let G = lC0(),
        Z = Yp2();
    if (A === "npm-local") {
        if (G && !Z) Q.push({
            issue: "Local installation not accessible",
            fix: `Alias exists but points to invalid target: ${G}. Update alias: alias claude="~/.claude/local/claude"`
        });
        else if (!G) Q.push({
            issue: "Local installation not accessible",
            fix: 'Create alias: alias claude="~/.claude/local/claude"'
        })
    }
    return Q
}


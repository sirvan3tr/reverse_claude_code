function PK7({
    onDone: A,
    force: Q,
    target: B
}) {
    let [G, Z] = w8.useState({
        type: "checking"
    });
    return w8.useEffect(() => {
        async function Y() {
            try {
                k(`Install: Starting installation process (force=${Q}, target=${B})`);
                let J = B || v5()?.autoUpdatesChannel || "latest";
                Z({
                    type: "installing",
                    version: J
                }), k(`Install: Calling installLatest(channelOrVersion=${J}, force=true, forceReinstall=${Q})`);
                let X = await Tb(J, !0, Q);
                if (k(`Install: installLatest returned version=${X.latestVersion}, wasUpdated=${X.wasUpdated}, lockFailed=${X.lockFailed}`), X.lockFailed) throw Error("Could not install - another process is currently installing Claude. Please try again in a moment.");
                if (!X.latestVersion) k("Install: Failed to retrieve version information during install", {
                    level: "error"
                });
                if (!X.wasUpdated) k("Install: Already up to date");
                Z({
                    type: "setting-up"
                });
                let I = await jb(!0);
                if (k(`Install: Setup launcher completed with ${I.length} messages`), I.length > 0) I.forEach((F) => k(`Install: Setup message: ${F.message}`));
                k("Install: Cleaning up npm installations after successful install");
                let {
                    removed: W,
                    errors: K,
                    warnings: V
                } = await pvA();
                if (W > 0) k(`Cleaned up ${W} npm installation(s)`);
                if (K.length > 0) k(`Cleanup errors: ${K.join(", ")}`);
                let H = dvA();
                if (H.length > 0) k(`Shell alias cleanup: ${H.map((F)=>F.message).join("; ")}`);
                n("tengu_claude_install_command", {
                    has_version: X.latestVersion ? 1 : 0,
                    forced: Q ? 1 : 0
                });
                let D = [...V, ...H.map((F) => F.message)];
                if (I.length > 0) Z({
                    type: "set-up",
                    messages: I.map((F) => F.message)
                }), setTimeout(() => {
                    Z({
                        type: "success",
                        version: X.latestVersion || "current",
                        setupMessages: [...I.map((F) => F.message), ...D]
                    })
                }, 2000);
                else k("Install: Shell PATH already configured"), Z({
                    type: "success",
                    version: X.latestVersion || "current",
                    setupMessages: D.length > 0 ? D : void 0
                })
            } catch (J) {
                k(`Install command failed: ${J}`, {
                    level: "error"
                }), Z({
                    type: "error",
                    message: J instanceof Error ? J.message : String(J)
                })
            }
        }
        Y()
    }, [Q, B]), w8.useEffect(() => {
        if (G.type === "success") setTimeout(() => {
            A("Claude Code installation completed successfully", {
                display: "system"
            })
        }, 2000);
        else if (G.type === "error") setTimeout(() => {
            A("Claude Code installation failed", {
                display: "system"
            })
        }, 3000)
    }, [G, A]), w8.default.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, G.type === "checking" && w8.default.createElement(C, {
        color: "claude"
    }, "Checking installation status..."), G.type === "cleaning-npm" && w8.default.createElement(C, {
        color: "warning"
    }, "Cleaning up old npm installations..."), G.type === "installing" && w8.default.createElement(C, {
        color: "claude"
    }, "Installing Claude Code native build ", G.version, "..."), G.type === "setting-up" && w8.default.createElement(C, {
        color: "claude"
    }, "Setting up launcher and shell integration..."), G.type === "set-up" && w8.default.createElement(AF9, {
        messages: G.messages
    }), G.type === "success" && w8.default.createElement(T, {
        flexDirection: "column",
        gap: 1
    }, w8.default.createElement(T, null, w8.default.createElement(C, {
        color: "success"
    }, G1.tick, " "), w8.default.createElement(C, {
        color: "success",
        bold: !0
    }, "Claude Code successfully installed!")), w8.default.createElement(T, {
        marginLeft: 2,
        flexDirection: "column",
        gap: 1
    }, G.version !== "current" && w8.default.createElement(T, null, w8.default.createElement(C, {
        dimColor: !0
    }, "Version: "), w8.default.createElement(C, {
        color: "claude"
    }, G.version)), w8.default.createElement(T, null, w8.default.createElement(C, {
        dimColor: !0
    }, "Location: "), w8.default.createElement(C, {
        color: "text"
    }, TK7()))), w8.default.createElement(T, {
        marginLeft: 2,
        flexDirection: "column",
        gap: 1
    }, w8.default.createElement(T, {
        marginTop: 1
    }, w8.default.createElement(C, {
        dimColor: !0
    }, "Next: Run "), w8.default.createElement(C, {
        color: "claude",
        bold: !0
    }, "claude --help"), w8.default.createElement(C, {
        dimColor: !0
    }, " to get started"))), G.setupMessages && w8.default.createElement(AF9, {
        messages: G.setupMessages
    })), G.type === "error" && w8.default.createElement(T, {
        flexDirection: "column",
        gap: 1
    }, w8.default.createElement(T, null, w8.default.createElement(C, {
        color: "error"
    }, G1.cross, " "), w8.default.createElement(C, {
        color: "error"
    }, "Installation failed")), w8.default.createElement(C, {
        color: "error"
    }, G.message), w8.default.createElement(T, {
        marginTop: 1
    }, w8.default.createElement(C, {
        dimColor: !0
    }, "Try running with --force to override checks"))))
}

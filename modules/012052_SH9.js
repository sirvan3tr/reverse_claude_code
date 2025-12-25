function SH9({
    onDone: A,
    commands: Q
}) {
    let {
        servers: B
    } = $W("project"), G = pG("trust_folder_dialog_copy", "variant", "control"), Z = jH9[G], Y = Object.keys(B).length > 0, J = NH9(), X = J.length > 0, I = LH9(), W = MH9(), K = W.length > 0, V = RH9(), H = V.length > 0, D = OH9(), F = D.length > 0, E = [...new Set([...J, ...I, ...W, ...V, ...D])], z = Q?.filter((d) => d.type === "prompt" && d.loadedFrom === "commands_DEPRECATED" && (d.source === "projectSettings" || d.source === "localSettings") && d.allowedTools?.some((e) => e === O4 || e.startsWith(O4 + "("))) ?? [], $ = Q?.filter((d) => d.type === "prompt" && (d.loadedFrom === "skills" || d.loadedFrom === "plugin") && (d.source === "projectSettings" || d.source === "localSettings" || d.source === "plugin") && d.allowedTools?.some((e) => e === O4 || e.startsWith(O4 + "("))) ?? [], L = z.length > 0, N = $.length > 0, M = z.map((d) => d.name), R = $.map((d) => d.name), j = I.length > 0 || L || N, P = uZ(X || j || K || H || F), S = [{
        name: "MCP servers",
        shouldShowWarning: () => Y,
        onChange: () => {
            let d = {
                enabledMcpjsonServers: Object.keys(B),
                enableAllProjectMcpServers: !0
            };
            nB("localSettings", d)
        }
    }, {
        name: "hooks",
        shouldShowWarning: () => X
    }, {
        name: "bash commands",
        shouldShowWarning: () => j
    }, {
        name: "OpenTelemetry headers helper commands",
        shouldShowWarning: () => F
    }].filter((d) => d.shouldShowWarning()), u = new Set(S.map((d) => d.name)), g = Object.keys(B);

    function s() {
        let d = ["files"];
        if (u.has("MCP servers")) d.push("MCP servers");
        if (u.has("hooks")) d.push("hooks");
        if (u.has("bash commands")) d.push("bash commands");
        if (u.has("OpenTelemetry headers helper commands")) d.push("OpenTelemetry headers helper commands");
        return SfA(d)
    }
    w5.default.useEffect(() => {
        let d = PH9() === t1();
        n("tengu_trust_dialog_shown", {
            isHomeDir: d,
            hasMcpServers: Y,
            hasHooks: X,
            hasBashExecution: j,
            hasApiKeyHelper: K,
            hasAwsCommands: H,
            hasOtelHeadersHelper: F,
            folderType: DR0(t1()),
            copyVariant: G
        })
    }, [Y, X, j, K, H, F, G]);

    function c(d) {
        if (d === "exit") {
            c6(1);
            return
        }
        let e = PH9() === t1();
        if (n("tengu_trust_dialog_accept", {
                isHomeDir: e,
                hasMcpServers: Y,
                hasHooks: X,
                hasBashExecution: j,
                hasApiKeyHelper: K,
                hasAwsCommands: H,
                hasOtelHeadersHelper: F,
                enableMcp: !0,
                folderType: DR0(t1()),
                copyVariant: G
            }), !e) hZ((QA) => ({
            ...QA,
            hasTrustDialogAccepted: !0
        }));
        S.forEach((QA) => {
            if (QA.onChange !== void 0) QA.onChange()
        }), A()
    }
    let v = xQ();
    if (x1((d, e) => {
            if (e.escape) {
                c6(0);
                return
            }
        }), P) return setTimeout(A), null;
    return w5.default.createElement(WJ, {
        color: "warning",
        titleColor: "warning",
        title: Z.title
    }, w5.default.createElement(T, {
        flexDirection: "column",
        gap: 1,
        paddingTop: 1
    }, w5.default.createElement(C, {
        bold: !0
    }, jA().cwd()), Z.bodyText !== null ? w5.default.createElement(C, null, Z.bodyText) : w5.default.createElement(C, null, "Claude Code may read, write, or execute files contained in this directory. This can pose security risks, so only use", " ", s(), " from trusted sources."), Z.showDetailedPermissions && (Y || X || j || K || H || F) && w5.default.createElement(T, {
        flexDirection: "column",
        gap: 1
    }, w5.default.createElement(C, {
        dimColor: !0
    }, "Execution allowed by:"), Y && w5.default.createElement(T, {
        paddingLeft: 2
    }, w5.default.createElement(C, null, w5.default.createElement(C, {
        dimColor: !0
    }, "• "), w5.default.createElement(C, {
        bold: !0
    }, ".mcp.json"), g.length > 0 && w5.default.createElement(C, {
        dimColor: !0
    }, " ", "(", SfA(g, 3), ")"))), E.length > 0 && w5.default.createElement(T, {
        paddingLeft: 2
    }, w5.default.createElement(C, null, w5.default.createElement(C, {
        dimColor: !0
    }, "• "), w5.default.createElement(C, {
        bold: !0
    }, E.join(", ")))), L && w5.default.createElement(T, {
        paddingLeft: 2
    }, w5.default.createElement(C, null, w5.default.createElement(C, {
        dimColor: !0
    }, "• "), w5.default.createElement(C, {
        bold: !0
    }, ".claude/commands"), w5.default.createElement(C, {
        dimColor: !0
    }, " ", "(", SfA(M, 3), ")"))), N && w5.default.createElement(T, {
        paddingLeft: 2
    }, w5.default.createElement(C, null, w5.default.createElement(C, {
        dimColor: !0
    }, "• "), w5.default.createElement(C, {
        bold: !0
    }, ".claude/skills"), w5.default.createElement(C, {
        dimColor: !0
    }, " (", SfA(R, 3), ")")))), w5.default.createElement(C, {
        dimColor: !0
    }, w5.default.createElement(X9, {
        url: "https://code.claude.com/docs/en/security"
    }, Z.learnMoreText)), w5.default.createElement(x0, {
        options: [{
            label: Z.yesButtonLabel,
            value: "enable_all"
        }, {
            label: Z.noButtonLabel,
            value: "exit"
        }],
        onChange: (d) => c(d),
        onCancel: () => c("exit")
    }), w5.default.createElement(C, {
        dimColor: !0
    }, v.pending ? w5.default.createElement(w5.default.Fragment, null, "Press ", v.keyName, " again to exit") : w5.default.createElement(w5.default.Fragment, null, "Enter to confirm · Esc to cancel"))))
}

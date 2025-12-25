function rl2({
    shell: A,
    onDone: Q,
    onKillShell: B,
    onBack: G
}) {
    let {
        columns: Z
    } = KB(), [Y, J] = ZkA.useState(0), [X, I] = ZkA.useState({
        stdout: "",
        stdoutLines: 0
    });
    x1((H, D) => {
        if (D.escape || D.return || H === " ") Q("Shell details dismissed", {
            display: "system"
        });
        else if (D.leftArrow && G) G();
        else if (H === "k" && A.status === "running" && B) B()
    });
    let W = xQ(),
        K = (H) => {
            let D = Math.floor((Date.now() - H) / 1000),
                F = Math.floor(D / 3600),
                E = Math.floor((D - F * 3600) / 60),
                z = D - F * 3600 - E * 60;
            return `${F>0?`${F}h `:""}${E>0||F>0?`${E}m `:""}${z}s`
        };
    ZkA.useEffect(() => {
        let H = YIA(A.id),
            {
                totalLines: D,
                truncatedContent: F
            } = ig(H);
        if (I({
                stdout: F,
                stdoutLines: D
            }), A.status === "running") {
            let E = setTimeout(() => {
                J((z) => z + 1)
            }, 1000);
            return () => clearTimeout(E)
        }
    }, [A.id, A.status, Y]);
    let V = A.command.length > 280 ? A.command.substring(0, 277) + "…" : A.command;
    return GG.default.createElement(T, {
        width: "100%",
        flexDirection: "column"
    }, GG.default.createElement(T, {
        width: "100%"
    }, GG.default.createElement(T, {
        borderStyle: "round",
        borderColor: "background",
        flexDirection: "column",
        marginTop: 1,
        paddingLeft: 1,
        paddingRight: 1,
        width: "100%"
    }, GG.default.createElement(T, null, GG.default.createElement(C, {
        color: "background",
        bold: !0
    }, "Shell details")), GG.default.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, GG.default.createElement(C, null, GG.default.createElement(C, {
        bold: !0
    }, "Status:"), " ", A.status === "running" ? GG.default.createElement(C, {
        color: "background"
    }, A.status, A.result?.code !== void 0 && ` (exit code: ${A.result.code})`) : A.status === "completed" ? GG.default.createElement(C, {
        color: "success"
    }, A.status, A.result?.code !== void 0 && ` (exit code: ${A.result.code})`) : GG.default.createElement(C, {
        color: "error"
    }, A.status, A.result?.code !== void 0 && ` (exit code: ${A.result.code})`)), GG.default.createElement(C, null, GG.default.createElement(C, {
        bold: !0
    }, "Runtime:"), " ", K(A.startTime)), GG.default.createElement(C, {
        wrap: "wrap"
    }, GG.default.createElement(C, {
        bold: !0
    }, "Command:"), " ", V)), GG.default.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, GG.default.createElement(C, {
        bold: !0
    }, "Output:"), X.stdout ? GG.default.createElement(GG.default.Fragment, null, GG.default.createElement(T, {
        borderStyle: "round",
        borderDimColor: !0,
        paddingX: 1,
        flexDirection: "column",
        height: 12,
        maxWidth: Z - 8
    }, X.stdout.split(`
`).slice(-10).map((H, D) => GG.default.createElement(C, {
        key: D,
        wrap: "truncate-end"
    }, H))), GG.default.createElement(C, {
        dimColor: !0,
        italic: !0
    }, X.stdoutLines > 10 ? `Showing last 10 lines of ${X.stdoutLines} total lines` : `Showing ${X.stdoutLines} lines`)) : GG.default.createElement(C, {
        dimColor: !0
    }, "No output available")))), GG.default.createElement(T, {
        marginLeft: 2
    }, W.pending ? GG.default.createElement(C, {
        dimColor: !0
    }, "Press ", W.keyName, " again to exit") : GG.default.createElement(C, {
        dimColor: !0
    }, GG.default.createElement(uB, null, G && GG.default.createElement(M0, {
        shortcut: "←",
        action: "go back"
    }), GG.default.createElement(M0, {
        shortcut: "Esc/Enter/Space",
        action: "close"
    }), A.status === "running" && B && GG.default.createElement(M0, {
        shortcut: "k",
        action: "kill"
    })))))
}

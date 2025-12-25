function $r2({
    session: A,
    toolUseContext: Q,
    onDone: B,
    onBack: G
}) {
    let [Z, Y] = $kA.useState(!1), [J, X] = $kA.useState(null);
    x1((F, E) => {
        if (E.escape || E.return || F === " ") B("Remote session details dismissed", {
            display: "system"
        });
        else if (E.leftArrow && G) G();
        else if (F === "t" && !Z) W()
    });
    let I = xQ();
    async function W() {
        Y(!0), X(null);
        try {
            await Er(A.id)
        } catch (F) {
            X(F instanceof Error ? F.message : String(F)), Y(!1)
        }
    }
    let K = (F) => {
            let E = Math.floor((Date.now() - F) / 1000),
                z = Math.floor(E / 3600),
                $ = Math.floor((E - z * 3600) / 60),
                L = E - z * 3600 - $ * 60;
            return `${z>0?`${z}h `:""}${$>0||z>0?`${$}m `:""}${L}s`
        },
        V = $kA.useMemo(() => {
            return GX(zr2(A.log.slice(-3))).filter((F) => F.type !== "progress")
        }, [A]),
        H = A.title.length > 50 ? A.title.substring(0, 47) + "..." : A.title,
        D = A.status === "pending" ? "starting" : A.status;
    return i8.default.createElement(T, {
        width: "100%",
        flexDirection: "column"
    }, i8.default.createElement(T, {
        width: "100%"
    }, i8.default.createElement(T, {
        borderStyle: "round",
        borderColor: "background",
        flexDirection: "column",
        marginTop: 1,
        paddingLeft: 1,
        paddingRight: 1,
        width: "100%"
    }, i8.default.createElement(T, null, i8.default.createElement(C, {
        color: "background",
        bold: !0
    }, "Remote session details")), i8.default.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, i8.default.createElement(C, null, i8.default.createElement(C, {
        bold: !0
    }, "Status"), ":", " ", D === "running" || D === "starting" ? i8.default.createElement(C, {
        color: "background"
    }, D) : D === "completed" ? i8.default.createElement(C, {
        color: "success"
    }, D) : i8.default.createElement(C, {
        color: "error"
    }, D)), i8.default.createElement(C, null, i8.default.createElement(C, {
        bold: !0
    }, "Runtime"), ": ", K(A.startTime)), i8.default.createElement(C, {
        wrap: "truncate-end"
    }, i8.default.createElement(C, {
        bold: !0
    }, "Title"), ": ", H), i8.default.createElement(C, null, i8.default.createElement(C, {
        bold: !0
    }, "Progress"), ":", " ", i8.default.createElement(eW1, {
        session: A
    })), i8.default.createElement(C, null, i8.default.createElement(C, {
        bold: !0
    }, "Session URL"), ":", " ", i8.default.createElement(C, {
        dimColor: !0
    }, "https://claude.ai/code/", A.id))), A.log.length > 0 && i8.default.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, i8.default.createElement(C, null, i8.default.createElement(C, {
        bold: !0
    }, "Recent messages"), ":"), i8.default.createElement(T, {
        flexDirection: "column",
        height: 10,
        overflowY: "hidden"
    }, V.map((F, E) => i8.default.createElement(RS, {
        key: E,
        message: F,
        messages: V,
        addMargin: E > 0,
        tools: Q.options.tools,
        commands: Q.options.commands,
        verbose: Q.options.verbose,
        erroredToolUseIDs: new Set,
        inProgressToolUseIDs: new Set,
        resolvedToolUseIDs: new Set,
        progressMessagesForMessage: [],
        shouldAnimate: !1,
        shouldShowDot: !1,
        style: "condensed",
        isTranscriptMode: !1,
        isStatic: !0
    }))), i8.default.createElement(T, {
        marginTop: 1
    }, i8.default.createElement(C, {
        dimColor: !0,
        italic: !0
    }, "Showing last ", Math.min(3, A.log.length), " of", " ", A.log.length, " messages"))), J && i8.default.createElement(T, {
        marginTop: 1
    }, i8.default.createElement(C, {
        color: "error"
    }, "Teleport failed: ", J)), Z && i8.default.createElement(T, {
        marginTop: 1
    }, i8.default.createElement(C, {
        color: "background"
    }, "Teleporting to session...")))), i8.default.createElement(T, {
        marginLeft: 2
    }, I.pending ? i8.default.createElement(C, {
        dimColor: !0
    }, "Press ", I.keyName, " again to exit") : i8.default.createElement(C, {
        dimColor: !0
    }, i8.default.createElement(uB, null, G && i8.default.createElement(M0, {
        shortcut: "←",
        action: "go back"
    }), i8.default.createElement(M0, {
        shortcut: "Esc/Enter/Space",
        action: "close"
    }), !Z && i8.default.createElement(M0, {
        shortcut: "t",
        action: "teleport"
    })))))
}

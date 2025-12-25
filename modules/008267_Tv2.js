function Tv2({
    userMessage: A,
    color: Q,
    dimColor: B,
    isCurrent: G,
    paddingRight: Z
}) {
    let {
        columns: Y
    } = KB();
    if (G) return g0.createElement(T, {
        width: "100%"
    }, g0.createElement(C, {
        italic: !0,
        color: Q,
        dimColor: B
    }, "(current)"));
    let J = A.message.content,
        X = typeof J === "string" ? J.trim() : J[J.length - 1]?.type === "text" ? J[J.length - 1].text.trim() : "(no prompt)";
    if (RX1(X)) return g0.createElement(T, {
        flexDirection: "row",
        width: "100%"
    }, g0.createElement(C, {
        italic: !0,
        color: Q,
        dimColor: B
    }, "((empty message))"));
    if (X.includes("<bash-input>")) {
        let I = Q9(X, "bash-input");
        if (I) return g0.createElement(T, {
            flexDirection: "row",
            width: "100%"
        }, g0.createElement(C, {
            color: "bashBorder"
        }, "!"), g0.createElement(C, {
            color: Q,
            dimColor: B
        }, " ", I))
    }
    if (X.includes("<command-message>")) {
        let I = Q9(X, "command-message"),
            W = Q9(X, "command-args");
        if (I)
            if (I.startsWith("The ")) return g0.createElement(T, {
                flexDirection: "row",
                width: "100%"
            }, g0.createElement(C, {
                color: Q,
                dimColor: B
            }, I));
            else return g0.createElement(T, {
                flexDirection: "row",
                width: "100%"
            }, g0.createElement(C, {
                color: Q,
                dimColor: B
            }, "/", I, " ", W))
    }
    return g0.createElement(T, {
        flexDirection: "row",
        width: "100%"
    }, g0.createElement(C, {
        color: Q,
        dimColor: B
    }, Z ? r5(X, Y - Z, !0) : X.slice(0, 500).split(`
`).slice(0, 4).join(`
`)))
}


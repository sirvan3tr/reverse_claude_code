function t59({
    onSubmit: A,
    defaultSelections: Q
}) {
    let [B, G] = GZ.useState(new Set(Q)), [Z, Y] = GZ.useState(0), [J, X] = GZ.useState(!1), I = [{
        value: "claude",
        label: "@Claude Code",
        description: "Tag @claude in issues and PR comments"
    }, {
        value: "claude-review",
        label: "Claude Code Review",
        description: "Automated code review on new PRs"
    }];
    return x1((W, K) => {
        if (K.upArrow) Y((V) => V > 0 ? V - 1 : I.length - 1), X(!1);
        else if (K.downArrow) Y((V) => V < I.length - 1 ? V + 1 : 0), X(!1);
        else if (W === " ") {
            let V = I[Z]?.value;
            if (V) G((H) => {
                let D = new Set(H);
                if (D.has(V)) D.delete(V);
                else D.add(V);
                return D
            })
        } else if (K.return)
            if (B.size === 0) X(!0);
            else A(Array.from(B))
    }), GZ.default.createElement(GZ.default.Fragment, null, GZ.default.createElement(T, {
        flexDirection: "column",
        borderStyle: "round",
        borderDimColor: !0,
        paddingX: 1,
        width: "100%"
    }, GZ.default.createElement(T, {
        flexDirection: "column",
        marginBottom: 1
    }, GZ.default.createElement(C, {
        bold: !0
    }, "Select GitHub workflows to install"), GZ.default.createElement(C, {
        dimColor: !0
    }, "We'll create a workflow file in your repository for each one you select."), GZ.default.createElement(T, {
        marginTop: 1
    }, GZ.default.createElement(C, {
        dimColor: !0
    }, "More workflow examples (issue triage, CI fixes, etc.) at:", " ", GZ.default.createElement(X9, {
        url: "https://github.com/anthropics/claude-code-action/blob/main/examples/"
    }, "https://github.com/anthropics/claude-code-action/blob/main/examples/")))), GZ.default.createElement(T, {
        flexDirection: "column",
        paddingX: 1
    }, I.map((W, K) => {
        let V = B.has(W.value),
            H = K === Z;
        return GZ.default.createElement(T, {
            key: W.value,
            flexDirection: "row",
            marginBottom: K < I.length - 1 ? 1 : 0
        }, GZ.default.createElement(T, {
            marginRight: 1,
            minWidth: 2
        }, GZ.default.createElement(C, {
            bold: H
        }, V ? "✓" : " ")), GZ.default.createElement(T, {
            flexDirection: "column"
        }, GZ.default.createElement(C, {
            bold: H
        }, W.label), GZ.default.createElement(C, {
            dimColor: !0
        }, W.description)))
    }))), GZ.default.createElement(T, {
        marginLeft: 2
    }, GZ.default.createElement(C, {
        dimColor: !0
    }, GZ.default.createElement(uB, null, GZ.default.createElement(M0, {
        shortcut: "↑↓",
        action: "Navigate"
    }), GZ.default.createElement(M0, {
        shortcut: "Space",
        action: "toggle"
    }), GZ.default.createElement(M0, {
        shortcut: "Enter",
        action: "confirm"
    })))), J && GZ.default.createElement(T, {
        marginLeft: 1
    }, GZ.default.createElement(C, {
        color: "error"
    }, "You must select at least one workflow to continue")))
}

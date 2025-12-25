function a97({
    rule: A,
    onDelete: Q,
    onCancel: B
}) {
    let G = xQ();
    x1((J, X) => {
        if (X.escape) B()
    });
    let Z = hQ.createElement(T, {
            flexDirection: "column",
            marginX: 2
        }, hQ.createElement(C, {
            bold: !0
        }, s5(A.ruleValue)), hQ.createElement(tV1, {
            ruleValue: A.ruleValue
        }), hQ.createElement(i97, {
            rule: A
        })),
        Y = hQ.createElement(T, {
            marginLeft: 3
        }, G.pending ? hQ.createElement(C, {
            dimColor: !0
        }, "Press ", G.keyName, " again to exit") : hQ.createElement(C, {
            dimColor: !0
        }, "Esc to cancel"));
    if (A.source === "policySettings") return hQ.createElement(hQ.Fragment, null, hQ.createElement(T, {
        flexDirection: "column",
        gap: 1,
        borderStyle: "round",
        paddingLeft: 1,
        paddingRight: 1,
        borderColor: "permission"
    }, hQ.createElement(C, {
        bold: !0,
        color: "permission"
    }, "Rule details"), Z, hQ.createElement(C, {
        italic: !0
    }, "This rule is configured by managed settings and cannot be modified.", `
`, "Contact your system administrator for more information.")), Y);
    return hQ.createElement(hQ.Fragment, null, hQ.createElement(T, {
        flexDirection: "column",
        gap: 1,
        borderStyle: "round",
        paddingLeft: 1,
        paddingRight: 1,
        borderColor: "error"
    }, hQ.createElement(C, {
        bold: !0,
        color: "error"
    }, "Delete ", n97(A.ruleBehavior), " tool?"), Z, hQ.createElement(C, null, "Are you sure you want to delete this permission rule?"), hQ.createElement(x0, {
        onChange: (J) => J === "yes" ? Q() : B(),
        onCancel: B,
        options: [{
            label: "Yes",
            value: "yes"
        }, {
            label: "No",
            value: "no"
        }]
    })), Y)
}


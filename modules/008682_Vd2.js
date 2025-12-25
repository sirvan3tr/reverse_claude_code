function Vd2({
    toolUseConfirm: A,
    onDone: Q,
    onReject: B
}) {
    let [G] = LQ(), [Z, Y] = k5.useState(""), [J, X] = k5.useState(null), [I, W] = k5.useState(3), K = A.input.plan, V = K === void 0, H = V ? rC() : void 0, D = K ?? Jz(), F = !D || D.trim() === "", [E, z] = k5.useState(() => {
        if (K) return K;
        return Jz() ?? "No plan found. Please write your plan to the plan file first."
    }), [$, L] = k5.useState(!1);
    k5.useEffect(() => {
        if ($) {
            let j = setTimeout(() => {
                L(!1)
            }, 5000);
            return () => clearTimeout(j)
        }
    }, [$]), x1((j, P) => {
        if (P.ctrl && j.toLowerCase() === "g")
            if (n("tengu_plan_external_editor_used", {}), V && H) {
                let b = yC0(H);
                if (b !== null) z(b), L(!0)
            } else {
                let b = sI1(E);
                if (b !== null && b !== E) z(b), L(!0)
            }
    });

    function N(j) {
        let P = V ? {} : {
            plan: E
        };
        if (j === "yes-bypass-permissions") n("tengu_plan_exit", {
            planLengthChars: E.length,
            outcome: j
        }), df(!0), op(!0), Q(), A.onAllow(P, [{
            type: "setMode",
            mode: "bypassPermissions",
            destination: "session"
        }]);
        else if (j === "yes-accept-edits") n("tengu_plan_exit", {
            planLengthChars: E.length,
            outcome: j
        }), df(!0), op(!0), Q(), A.onAllow(P, [{
            type: "setMode",
            mode: "acceptEdits",
            destination: "session"
        }]);
        else if (j === "yes-default") n("tengu_plan_exit", {
            planLengthChars: E.length,
            outcome: j
        }), df(!0), op(!0), Q(), A.onAllow(P, [{
            type: "setMode",
            mode: "default",
            destination: "session"
        }]);
        else {
            let b = Z.trim();
            if (!b) return;
            n("tengu_plan_exit", {
                planLengthChars: E.length,
                outcome: "no"
            }), Q(), B(), A.onReject(b)
        }
    }
    let M = Md(),
        R = M ? oH(M) : null;
    if (F) return k5.default.createElement(WJ, {
        color: "planMode",
        title: "Exit plan mode?"
    }, k5.default.createElement(T, {
        flexDirection: "column",
        paddingX: 1,
        marginTop: 1
    }, k5.default.createElement(C, null, "Claude wants to exit plan mode"), k5.default.createElement(T, {
        marginTop: 1
    }, k5.default.createElement(x0, {
        options: [{
            label: "Yes",
            value: "yes"
        }, {
            label: "No",
            value: "no"
        }],
        onChange: function(P) {
            if (P === "yes") n("tengu_plan_exit", {
                planLengthChars: 0,
                outcome: "yes-default"
            }), df(!0), op(!0), Q(), A.onAllow({}, [{
                type: "setMode",
                mode: "default",
                destination: "session"
            }]);
            else n("tengu_plan_exit", {
                planLengthChars: 0,
                outcome: "no"
            }), Q(), B(), A.onReject()
        },
        onCancel: () => {
            n("tengu_plan_exit", {
                planLengthChars: 0,
                outcome: "no"
            }), Q(), B(), A.onReject()
        }
    }))));
    return k5.default.createElement(k5.default.Fragment, null, k5.default.createElement(WJ, {
        color: "planMode",
        title: "Ready to code?",
        innerPaddingX: 0
    }, k5.default.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, k5.default.createElement(T, {
        paddingX: 1
    }, k5.default.createElement(C, null, "Here is Claude's plan:")), k5.default.createElement(T, {
        borderDimColor: !0,
        borderColor: "subtle",
        borderStyle: "dashed",
        flexDirection: "column",
        borderLeft: !1,
        borderRight: !1,
        paddingX: 1,
        marginBottom: 1,
        overflow: "hidden"
    }, k5.default.createElement(T$, null, E)), k5.default.createElement(T, {
        flexDirection: "column",
        paddingX: 1
    }, k5.default.createElement(Gq, {
        permissionResult: A.permissionResult,
        toolType: "tool"
    }), k5.default.createElement(C, {
        dimColor: !0
    }, "Would you like to proceed?"), k5.default.createElement(T, {
        marginTop: 1
    }, k5.default.createElement(x0, {
        options: [...G.toolPermissionContext.isBypassPermissionsModeAvailable ? [{
            label: "Yes, and bypass permissions",
            value: "yes-bypass-permissions"
        }] : [{
            label: "Yes, and auto-accept edits",
            value: "yes-accept-edits"
        }], ...[], {
            label: "Yes, and manually approve edits",
            value: "yes-default"
        }, {
            type: "input",
            label: "No, keep planning",
            value: "no",
            placeholder: "Type here to tell Claude what to change",
            onChange: Y
        }],
        onChange: (j) => N(j),
        onCancel: () => {
            n("tengu_plan_exit", {
                planLengthChars: E.length,
                outcome: "no"
            }), Q(), B(), A.onReject()
        },
        onFocus: X
    }))))), R && k5.default.createElement(T, {
        flexDirection: "row",
        gap: 1,
        paddingX: 1,
        marginTop: 1
    }, k5.default.createElement(T, null, k5.default.createElement(C, {
        dimColor: !0
    }, "ctrl-g to edit in "), k5.default.createElement(C, {
        bold: !0,
        dimColor: !0
    }, R), V && H && k5.default.createElement(C, {
        dimColor: !0
    }, " · ", H)), $ && k5.default.createElement(T, null, k5.default.createElement(C, {
        dimColor: !0
    }, " · "), k5.default.createElement(C, {
        color: "success"
    }, G1.tick, "Plan saved!"))))
}

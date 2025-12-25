function AH1({
    onExit: A,
    initialTab: Q = "allow"
}) {
    let [B, G] = fW.useState([]), [{
        toolPermissionContext: Z
    }, Y] = LQ(), {
        isFocused: J,
        filterFocusSequences: X
    } = Mv(), [I, W] = fW.useState(), [K, V] = fW.useState(), [H, D] = fW.useState(null), [F, E] = fW.useState(null), [z, $] = fW.useState(!1), [L, N] = fW.useState(null), [M, R] = fW.useState(""), [j, P] = fW.useState(!1), b = fW.useMemo(() => {
        let _A = new Map;
        return aDA(Z).forEach((YA) => {
            _A.set(JSON.stringify(YA), YA)
        }), _A
    }, [Z]), S = fW.useMemo(() => {
        let _A = new Map;
        return lDA(Z).forEach((YA) => {
            _A.set(JSON.stringify(YA), YA)
        }), _A
    }, [Z]), u = fW.useMemo(() => {
        let _A = new Map;
        return QH1(Z).forEach((YA) => {
            _A.set(JSON.stringify(YA), YA)
        }), _A
    }, [Z]), g = fW.useCallback((_A, YA = "") => {
        let RA = (() => {
                switch (_A) {
                    case "allow":
                        return b;
                    case "deny":
                        return S;
                    case "ask":
                        return u;
                    case "workspace":
                        return new Map
                }
            })(),
            EA = [];
        if (_A !== "workspace" && !YA) EA.push({
            label: `Add a new rule${G1.ellipsis}`,
            value: "add-new-rule"
        });
        let xA = Array.from(RA.keys()).sort((mA, AA) => {
                let WA = RA.get(mA),
                    qA = RA.get(AA);
                if (WA && qA) {
                    let $A = s5(WA.ruleValue).toLowerCase(),
                        KA = s5(qA.ruleValue).toLowerCase();
                    return $A.localeCompare(KA)
                }
                return 0
            }),
            DA = YA.toLowerCase();
        for (let mA of xA) {
            let AA = RA.get(mA);
            if (AA) {
                let WA = s5(AA.ruleValue);
                if (YA && !WA.toLowerCase().includes(DA)) continue;
                EA.push({
                    label: WA,
                    value: mA
                })
            }
        }
        return {
            options: EA,
            rulesByKey: RA
        }
    }, [b, S, u]), s = xQ();
    x1((_A, YA) => {
        let RA = !YA.ctrl && !YA.meta;
        if (j)
            if (YA.escape)
                if (M.length > 0) R("");
                else P(!1);
        else if (YA.return || YA.upArrow || YA.downArrow) P(!1);
        else if (YA.backspace || YA.delete)
            if (M.length === 0) P(!1);
            else R((EA) => EA.slice(0, -1));
        else {
            let EA = X(_A, YA);
            if (EA && RA) R((xA) => xA + EA)
        } else if (_A === "/" && RA) P(!0), R("");
        else if (RA && _A.length > 0 && _A !== "j" && _A !== "k" && _A !== "m" && _A !== "i" && !/^\s+$/.test(_A)) {
            let EA = X(_A, YA);
            if (EA) P(!0), R(EA)
        }
    }, {
        isActive: !I && !H && !F && !z && !L
    });
    let c = fW.useCallback((_A, YA) => {
            let {
                rulesByKey: RA
            } = g(YA);
            if (_A === "add-new-rule") {
                D(YA);
                return
            } else {
                W(RA.get(_A));
                return
            }
        }, [g]),
        v = fW.useCallback(() => {
            D(null)
        }, []),
        d = fW.useCallback((_A, YA) => {
            E({
                ruleValue: _A,
                ruleBehavior: YA
            }), D(null)
        }, []),
        e = fW.useCallback((_A) => {
            E(null);
            for (let YA of _A) G((RA) => [...RA, `Added ${YA.ruleBehavior} rule ${V1.bold(s5(YA.ruleValue))}`])
        }, []),
        QA = fW.useCallback(() => {
            E(null)
        }, []),
        TA = () => {
            if (!I) return;
            let {
                options: _A
            } = g(I.ruleBehavior), YA = JSON.stringify(I), RA = _A.filter((DA) => DA.value !== "add-new-rule").map((DA) => DA.value), EA = RA.indexOf(YA), xA;
            if (EA !== -1) {
                if (EA < RA.length - 1) xA = RA[EA + 1];
                else if (EA > 0) xA = RA[EA - 1]
            }
            V(xA), j89({
                rule: I,
                initialContext: Z,
                setToolPermissionContext(DA) {
                    Y((mA) => ({
                        ...mA,
                        toolPermissionContext: DA
                    }))
                }
            }), G((DA) => [...DA, `Deleted ${I.ruleBehavior} rule ${V1.bold(s5(I.ruleValue))}`]), W(void 0)
        };
    if (I) return hQ.createElement(a97, {
        rule: I,
        onDelete: TA,
        onCancel: () => W(void 0)
    });
    if (H && H !== "workspace") return hQ.createElement(w89, {
        onCancel: v,
        onSubmit: d,
        ruleBehavior: H
    });
    if (F) return hQ.createElement(T89, {
        onAddRules: e,
        onCancel: QA,
        ruleValues: [F.ruleValue],
        ruleBehavior: F.ruleBehavior,
        initialContext: Z,
        setToolPermissionContext: (_A) => {
            Y((YA) => ({
                ...YA,
                toolPermissionContext: _A
            }))
        }
    });
    if (z) return hQ.createElement(C11, {
        onAddDirectory: (_A, YA) => {
            let EA = {
                    type: "addDirectories",
                    directories: [_A],
                    destination: YA ? "localSettings" : "session"
                },
                xA = WW(Z, EA);
            if (Y((DA) => ({
                    ...DA,
                    toolPermissionContext: xA
                })), YA) $v(EA);
            G((DA) => [...DA, `Added directory ${V1.bold(_A)} to workspace${YA?" and saved to local settings":" for this session"}`]), $(!1)
        },
        onCancel: () => $(!1),
        permissionContext: Z
    });
    if (L) return hQ.createElement(M89, {
        directoryPath: L,
        onRemove: () => {
            G((_A) => [..._A, `Removed directory ${V1.bold(L)} from workspace`]), N(null)
        },
        onCancel: () => N(null),
        permissionContext: Z,
        setPermissionContext: (_A) => {
            Y((YA) => ({
                ...YA,
                toolPermissionContext: _A
            }))
        }
    });

    function wA(_A) {
        switch (_A) {
            case "allow":
                return "Claude Code won't ask before using allowed tools.";
            case "deny":
                return "Claude Code will always reject requests to use denied tools.";
            case "ask":
                return "Claude Code will always ask for confirmation before using these tools.";
            case "workspace":
                return "Claude Code can read files in the workspace, and make edits when auto-accept edits is on."
        }
    }

    function zA(_A) {
        if (_A === "workspace") return hQ.createElement(L89, {
            onExit: A,
            getToolPermissionContext: () => Z,
            onRequestAddDirectory: () => $(!0),
            onRequestRemoveDirectory: (RA) => N(RA)
        });
        let {
            options: YA
        } = g(_A, M);
        return hQ.createElement(o97, {
            options: YA,
            searchQuery: M,
            isSearchMode: j,
            isFocused: J,
            onSelect: (RA) => c(RA, _A),
            onCancel: () => {
                if (B.length > 0) A(B.join(`
`));
                else A("Permissions dialog dismissed", {
                    display: "system"
                })
            },
            lastFocusedRuleKey: K,
            onUpFromFirstItem: () => P(!0)
        })
    }
    return hQ.createElement(T, {
        flexDirection: "column",
        flexShrink: 0
    }, hQ.createElement($8, {
        dividerColor: "permission"
    }), hQ.createElement(T, {
        paddingX: 1,
        flexDirection: "column",
        flexShrink: 0
    }, hQ.createElement(w_, {
        title: "Permissions:",
        color: "permission",
        defaultTab: Q,
        hidden: !!I || !!H || !!F || z || !!L,
        useFullWidth: !0
    }, hQ.createElement(fX, {
        id: "allow",
        title: "Allow"
    }, hQ.createElement(T, {
        flexDirection: "column",
        flexShrink: 0
    }, hQ.createElement(C, null, wA("allow")), zA("allow"))), hQ.createElement(fX, {
        id: "ask",
        title: "Ask"
    }, hQ.createElement(T, {
        flexDirection: "column"
    }, hQ.createElement(C, null, wA("ask")), zA("ask"))), hQ.createElement(fX, {
        id: "deny",
        title: "Deny"
    }, hQ.createElement(T, {
        flexDirection: "column"
    }, hQ.createElement(C, null, wA("deny")), zA("deny"))), hQ.createElement(fX, {
        id: "workspace",
        title: "Workspace"
    }, hQ.createElement(T, {
        flexDirection: "column"
    }, hQ.createElement(C, null, wA("workspace")), zA("workspace")))), hQ.createElement(T, {
        marginTop: 1
    }, hQ.createElement(C, {
        dimColor: !0
    }, s.pending ? hQ.createElement(hQ.Fragment, null, "Press ", s.keyName, " again to exit") : hQ.createElement(hQ.Fragment, null, "Press ↑↓ to navigate · Enter to select · Type to search · Esc to cancel")))))
}

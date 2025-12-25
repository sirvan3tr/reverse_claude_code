function ed2({
    serverName: A,
    request: Q,
    onResponse: B,
    signal: G
}) {
    let {
        message: Z,
        requestedSchema: Y
    } = Q, [J, X] = _9.useState(null), [I, W] = _9.useState(() => {
        let wA = {};
        if (Y.properties) {
            for (let [zA, SA] of Object.entries(Y.properties))
                if (typeof SA === "object" && SA !== null) {
                    if (SA.default !== void 0) wA[zA] = SA.default
                }
        }
        return wA
    }), [K, V] = _9.useState(() => {
        let wA = {};
        for (let [zA, SA] of Object.entries(Y.properties))
            if (td2(SA) && SA?.default !== void 0) {
                let _A = dC0(String(SA.default), SA);
                if (!_A.isValid && _A.error) wA[zA] = _A.error
            } return wA
    });
    _9.useEffect(() => {
        if (!G) return;
        let wA = () => {
            B("cancel")
        };
        if (G.aborted) {
            wA();
            return
        }
        return G.addEventListener("abort", wA), () => {
            G.removeEventListener("abort", wA)
        }
    }, [G, B]);
    let H = _9.useMemo(() => {
            let wA = Y.required ?? [];
            return Object.entries(Y.properties).map(([zA, SA]) => ({
                name: zA,
                schema: SA,
                isRequired: wA.includes(zA)
            }))
        }, [Y]),
        [D, F] = _9.useState(0),
        [E, z] = _9.useState(),
        [$, L] = _9.useState(""),
        [N, M] = _9.useState(0),
        {
            columns: R
        } = KB(),
        j = D !== void 0 ? H[D] : void 0,
        P = j && td2(j.schema);
    xQ(), dX1("Claude Code needs your input", "elicitation_dialog");

    function b(wA) {
        let zA = H.length + 2,
            SA = D ?? (J === "accept" ? H.length : J === "decline" ? H.length + 1 : void 0),
            _A = SA !== void 0 ? (SA + (wA === "up" ? zA - 1 : 1)) % zA : 0;
        if (_A < H.length) F(_A), X(null);
        else F(void 0), X(_A === H.length ? "accept" : "decline")
    }

    function S(wA, zA) {
        W((SA) => {
            let _A = {
                ...SA
            };
            if (zA === void 0) delete _A[wA];
            else _A[wA] = zA;
            return _A
        })
    }

    function u(wA, zA) {
        V((SA) => {
            let _A = {
                ...SA
            };
            if (zA) _A[wA] = zA;
            else delete _A[wA];
            return _A
        })
    }

    function g(wA) {
        if (!wA) return;
        S(wA, void 0), u(wA), z(void 0), L(""), M(0)
    }

    function s(wA) {
        if (!j) return;
        if (wA.trim() === "" && (j.schema.type !== "string" || ("format" in j.schema) && j.schema.format !== void 0)) {
            g(j.name), b("down");
            return
        }
        let SA = dC0(wA, j.schema);
        S(j.name, SA.isValid ? SA.value : wA), u(j.name, SA.isValid ? void 0 : SA.error), z(void 0), L(""), M(0), b("down")
    }

    function c() {
        if (!j) return;
        z(void 0), L(""), M(0)
    }
    x1((wA, zA) => {
        if (j && E === j.name) {
            if (kvA(j?.schema)) return;
            if (P) {
                if (zA.escape && $ === "") {
                    c();
                    return
                }
            }
        } else {
            if (zA.escape) {
                B("cancel");
                return
            }
            if (zA.return && J === "accept") {
                if (v() && Object.keys(K).length === 0) B("accept", I);
                return
            }
            if (zA.return && J === "decline") {
                B("decline");
                return
            }
            if (zA.upArrow || zA.downArrow) {
                b(zA.upArrow ? "up" : "down");
                return
            }
            if (j) {
                let {
                    schema: SA,
                    name: _A,
                    isRequired: YA
                } = j, RA = I[_A];
                if (zA.backspace && !YA) {
                    g(j.name);
                    return
                }
                if (zA.return) {
                    if (SA.type === "boolean") {
                        S(_A, !(RA ?? !1)), b("down");
                        return
                    }
                    if (z(_A), P) {
                        let EA = RA !== void 0 ? String(RA) : "";
                        L(EA), M(EA.length)
                    }
                }
            }
        }
    }, {
        isActive: !0
    });
    let v = () => {
            let wA = Y.required || [];
            for (let zA of wA) {
                let SA = I[zA];
                if (SA === void 0 || SA === null || SA === "") return !1
            }
            return !0
        },
        d = () => {
            if (!H.length) return null;
            return _9.default.createElement(T, {
                flexDirection: "column",
                gap: 1
            }, H.map((wA, zA) => {
                let {
                    name: SA,
                    schema: _A,
                    isRequired: YA
                } = wA, RA = zA === D && !J, EA = I[SA], xA = (() => {
                    if (!RA || E !== void 0) return null;
                    let mA = _A.type === "boolean" ? "toggle" : kvA(_A) ? "select" : "edit",
                        AA = EA === void 0 || YA ? `(Press Enter to ${mA})` : `(Press Enter to ${mA}, Backspace to unset)`;
                    return _9.default.createElement(C, {
                        dimColor: !0
                    }, " ", AA)
                })(), DA = (mA, AA) => {
                    return _9.default.createElement(T, {
                        key: SA,
                        flexDirection: "column"
                    }, _9.default.createElement(T, {
                        gap: 1,
                        paddingLeft: RA ? 0 : 2
                    }, RA && _9.default.createElement(C, {
                        color: "success"
                    }, G1.pointer), _9.default.createElement(T, {
                        flexGrow: 1,
                        flexDirection: "column"
                    }, mA, _A.description && _9.default.createElement(T, {
                        marginLeft: 2
                    }, _9.default.createElement(C, {
                        dimColor: !0
                    }, _A.description)), AA && _9.default.createElement(T, {
                        marginLeft: 2
                    }, _9.default.createElement(C, {
                        color: "error",
                        bold: !0
                    }, G1.warning, " ", AA)))))
                };
                if (kvA(_A)) {
                    let mA = YW1(_A),
                        AA = mC0(_A),
                        WA = mA.map((qA, $A) => ({
                            label: AA[$A] ?? qA,
                            value: qA
                        }));
                    if (RA && E === SA) return _9.default.createElement(T, {
                        key: SA,
                        flexDirection: "column"
                    }, _9.default.createElement(C, {
                        color: "success"
                    }, _A.title || SA, YA && _9.default.createElement(C, {
                        color: "error"
                    }, "*"), _A.description && _9.default.createElement(C, {
                        dimColor: !0
                    }, " - ", _A.description)), _9.default.createElement(x0, {
                        options: WA,
                        defaultValue: EA !== void 0 ? EA : _A.default ?? mA[0],
                        onChange: (qA) => {
                            S(SA, qA), z(void 0), b("down")
                        },
                        onCancel: () => {
                            z(void 0)
                        }
                    }));
                    else {
                        let qA = EA !== void 0 ? od2(_A, EA) : _9.default.createElement(JW1, null);
                        return DA(_9.default.createElement(C, {
                            color: RA ? "success" : void 0
                        }, _A.title || SA, YA && _9.default.createElement(C, {
                            color: "error"
                        }, "*"), ": ", qA, xA))
                    }
                } else if (_A.type === "boolean") return DA(_9.default.createElement(C, {
                    color: RA ? "success" : void 0
                }, _A.title || SA, YA && _9.default.createElement(C, {
                    color: "error"
                }, "*"), ":", " ", EA !== void 0 ? EA ? `${G1.tick} Yes` : `${G1.cross} No` : _9.default.createElement(JW1, null), xA));
                else if (P) {
                    let mA = K[SA],
                        AA = rd2(_A);
                    if (RA && E === SA) return DA(_9.default.createElement(T, {
                        flexDirection: "column"
                    }, _9.default.createElement(C, {
                        color: "success"
                    }, _A.title || SA, YA && _9.default.createElement(C, {
                        color: "error"
                    }, "*"), ":", AA && _9.default.createElement(C, {
                        dimColor: !0
                    }, ` ${AA}`)), _9.default.createElement(T, {
                        marginLeft: 2
                    }, _9.default.createElement(C6, {
                        value: $,
                        onChange: L,
                        onSubmit: s,
                        onExit: c,
                        placeholder: `Enter ${_A.type}…`,
                        columns: Math.min(R - 6, 80),
                        cursorOffset: N,
                        onChangeCursorOffset: M,
                        focus: !0,
                        showCursor: !0,
                        multiline: _A.type === "string"
                    }))));
                    return DA(_9.default.createElement(C, {
                        color: RA ? "success" : void 0
                    }, _A.title || SA, YA && _9.default.createElement(C, {
                        color: "error"
                    }, "*"), ":", " ", EA === void 0 ? _9.default.createElement(JW1, null) : String(EA), xA), mA)
                } else return DA(_9.default.createElement(C, {
                    color: RA ? "success" : void 0
                }, _A.title || SA, YA && _9.default.createElement(C, {
                    color: "error"
                }, "*"), ":", " ", EA === void 0 ? _9.default.createElement(JW1, null) : String(EA), xA))
            }))
        },
        e = (wA) => {
            return Y.properties[wA]?.title ?? wA
        },
        QA = Object.keys(K),
        TA = (Y.required || []).filter((wA) => I[wA] === void 0);
    return _9.default.createElement(T, {
        flexDirection: "column",
        gap: 1,
        padding: 1,
        borderStyle: "round",
        borderColor: "permission"
    }, _9.default.createElement(C, {
        bold: !0
    }, G1.info, " MCP Server “", A, "” requests your input"), _9.default.createElement(T, {
        padding: 1
    }, _9.default.createElement(C, null, Z)), d(), H.length > 0 && _9.default.createElement(_9.default.Fragment, null, TA.length > 0 && _9.default.createElement(C, {
        color: "error"
    }, G1.warning, " Missing required fields:", " ", TA.map(e).join(", ")), QA.length > 0 && _9.default.createElement(C, {
        color: "error"
    }, G1.warning, " Validation errors in:", " ", QA.map(e).join(", ")), _9.default.createElement(C, {
        bold: !0,
        color: J === "accept" ? "success" : void 0,
        inverse: J === "accept"
    }, "Accept"), _9.default.createElement(C, {
        bold: !0,
        color: J === "decline" ? "error" : void 0,
        inverse: J === "decline"
    }, "Decline"), _9.default.createElement(C, {
        dimColor: !0
    }, "Press ↑↓ to navigate · Enter to edit · Esc to cancel / go back")))
}

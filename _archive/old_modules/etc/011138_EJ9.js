function EJ9({
    toolNames: A,
    onExit: Q
}) {
    let [B, G] = kI.useState([]), [Z, Y] = kI.useState({
        mode: "select-event"
    }), [J, X] = kI.useState(0), [I, W] = kI.useState(() => {
        return zQ()?.disableAllHooks === !0 && gB("policySettings")?.disableAllHooks === !0
    }), [K, V] = kI.useState(() => {
        return gB("policySettings")?.allowManagedHooksOnly === !0
    });
    iYA((wA) => {
        if (wA === "policySettings") {
            let SA = zQ()?.disableAllHooks === !0;
            W(SA && gB("policySettings")?.disableAllHooks === !0), V(gB("policySettings")?.allowManagedHooksOnly === !0)
        }
    });
    let [H, D] = kI.useState(""), [F, E] = kI.useState(""), z = Z.mode, $ = "event" in Z ? Z.event : "PreToolUse", L = "matcher" in Z ? Z.matcher : null, [N] = LQ(), {
        mcp: M
    } = N, R = kI.useMemo(() => [...A, ...M.tools.map((wA) => wA.name)], [A, M.tools]), j = kI.useMemo(() => IJ9(N, R), [R, J, N]), P = kI.useMemo(() => WJ9(j, $), [j, $]), b = kI.useMemo(() => KJ9(j, $, L), [j, $, L]);
    x1((wA, zA) => {
        if (z === "save-hook") return;
        if (zA.escape) {
            switch (z) {
                case "select-event":
                    if (B.length > 0) Q(B.join(`
`));
                    else Q("Hooks dialog dismissed", {
                        display: "system"
                    });
                    break;
                case "select-matcher":
                    Y({
                        mode: "select-event"
                    });
                    break;
                case "add-matcher":
                    if ("event" in Z) Y({
                        mode: "select-matcher",
                        event: Z.event,
                        matcherMetadata: Z.matcherMetadata
                    });
                    E("");
                    break;
                case "delete-matcher":
                    if ("event" in Z) Y({
                        mode: "select-matcher",
                        event: Z.event,
                        matcherMetadata: Z.matcherMetadata
                    });
                    break;
                case "select-hook":
                    if ("event" in Z) {
                        let SA = id(Z.event, R);
                        if (SA !== void 0) Y({
                            mode: "select-matcher",
                            event: Z.event,
                            matcherMetadata: SA
                        });
                        else Y({
                            mode: "select-event"
                        })
                    }
                    break;
                case "add-hook":
                    if ("event" in Z && "matcher" in Z) Y({
                        mode: "select-hook",
                        event: Z.event,
                        matcher: Z.matcher
                    });
                    D("");
                    break;
                case "delete-hook":
                    if ("event" in Z && Z.mode === "delete-hook") {
                        let {
                            hook: SA
                        } = Z;
                        Y({
                            mode: "select-hook",
                            event: Z.event,
                            matcher: SA.matcher || ""
                        })
                    }
                    break
            }
            return
        }
        switch (z) {
            case "select-event":
                if (zA.return) {
                    let SA = $,
                        _A = id(SA, R);
                    if (_A !== void 0) Y({
                        mode: "select-matcher",
                        event: SA,
                        matcherMetadata: _A
                    });
                    else Y({
                        mode: "select-hook",
                        event: SA,
                        matcher: ""
                    })
                }
                break;
            case "add-matcher":
                if (zA.return && F.trim() && "event" in Z) Y({
                    mode: "select-hook",
                    event: Z.event,
                    matcher: F.trim()
                });
                break;
            case "add-hook":
                if (zA.return && H.trim() && "event" in Z && "matcher" in Z) {
                    let SA = {
                        event: Z.event,
                        config: {
                            type: "command",
                            command: H.trim()
                        },
                        matcher: id(Z.event, R) !== void 0 ? Z.matcher : ""
                    };
                    Y({
                        mode: "save-hook",
                        event: Z.event,
                        hookToSave: SA
                    })
                }
                break;
            case "delete-matcher":
            case "delete-hook":
            case "select-matcher":
            case "select-hook":
                break
        }
    });
    let S = kI.useCallback(() => {
            if (Z.mode === "save-hook") {
                let {
                    hookToSave: wA
                } = Z;
                G((zA) => [...zA, `Added ${wA.event} hook: ${V1.bold(d$(wA.config))}`]), Y({
                    mode: "select-hook",
                    event: wA.event,
                    matcher: wA.matcher
                })
            }
            D(""), X((wA) => wA + 1)
        }, [Z]),
        u = kI.useCallback(() => {
            if (Z.mode === "save-hook") {
                let {
                    hookToSave: wA
                } = Z;
                Y({
                    mode: "select-hook",
                    event: wA.event,
                    matcher: wA.matcher
                })
            }
            D("")
        }, [Z]),
        g = kI.useCallback(async () => {
            if (Z.mode !== "delete-hook") return;
            let {
                hook: wA,
                event: zA
            } = Z;
            await CJ9(wA), n("tengu_hook_deleted", {
                event: wA.event,
                source: wA.source,
                has_matcher: wA.matcher ? 1 : 0
            }), G((YA) => [...YA, `Deleted ${wA.event} hook: ${V1.bold(d$(wA.config))}`]), X((YA) => YA + 1);
            let SA = wA.matcher || "",
                _A = j[zA]?.[SA]?.filter((YA) => !TvA(YA.config, wA.config));
            if (!_A || _A.length === 0) {
                let YA = id(zA, R);
                if (YA !== void 0) Y({
                    mode: "select-matcher",
                    event: zA,
                    matcherMetadata: YA
                });
                else Y({
                    mode: "select-event"
                })
            } else Y({
                mode: "select-hook",
                event: zA,
                matcher: SA
            })
        }, [Z, j, R]),
        s = kI.useCallback(() => {
            if (Z.mode === "delete-matcher") {
                let {
                    matcher: wA,
                    event: zA
                } = Z;
                G((SA) => [...SA, `Deleted matcher: ${V1.bold(wA)}`]), Y({
                    mode: "select-matcher",
                    event: zA,
                    matcherMetadata: Z.matcherMetadata
                })
            }
        }, [Z]),
        c = nbA(R),
        v = $J9();
    kI.useEffect(() => {
        abA()
    }, []);
    let e = zQ()?.disableAllHooks === !0,
        QA = kI.useCallback(() => {
            Q(B.length > 0 ? B.join(`
`) : "Hooks dialog dismissed", {
                display: B.length === 0 ? "system" : void 0
            })
        }, [B, Q]),
        TA = kI.useMemo(() => Object.values(j).reduce((wA, zA) => {
            return wA + Object.values(zA).reduce((SA, _A) => SA + _A.length, 0)
        }, 0), [j]);
    if (e) return x6.createElement(I6, {
        title: "Hook Configuration - Disabled",
        onCancel: QA,
        borderDimColor: !1,
        hideInputGuide: I
    }, x6.createElement(T, {
        flexDirection: "column",
        gap: 1
    }, x6.createElement(T, {
        flexDirection: "column"
    }, x6.createElement(C, null, "All hooks are currently ", x6.createElement(C, {
        bold: !0
    }, "disabled"), I && " by a managed settings file", ". You have", " ", x6.createElement(C, {
        bold: !0
    }, TA), " configured hook", TA !== 1 ? "s" : "", " that", " ", TA !== 1 ? "are" : "is", " not running."), x6.createElement(T, {
        marginTop: 1
    }, x6.createElement(C, {
        dimColor: !0
    }, "When hooks are disabled:")), x6.createElement(C, {
        dimColor: !0
    }, "• No hook commands will execute"), x6.createElement(C, {
        dimColor: !0
    }, "• StatusLine will not be displayed"), x6.createElement(C, {
        dimColor: !0
    }, "• Tool operations will proceed without hook validation")), !I && x6.createElement(T, {
        flexDirection: "column"
    }, x6.createElement(C, {
        bold: !0
    }, "Options:"), x6.createElement(x0, {
        options: [{
            label: "Re-enable all hooks",
            value: "enable"
        }, {
            label: "Exit",
            value: "exit"
        }],
        onChange: (wA) => {
            if (wA === "enable") nB("localSettings", {
                disableAllHooks: !1
            }), Q("Re-enabled all hooks");
            else QA()
        },
        onCancel: QA
    }))));
    switch (Z.mode) {
        case "save-hook":
            return x6.createElement(pY9, {
                event: Z.hookToSave.event,
                eventSummary: c[Z.hookToSave.event].summary,
                config: Z.hookToSave.config,
                matcher: Z.hookToSave.matcher,
                onSuccess: S,
                onCancel: u
            });
        case "select-event":
            return x6.createElement(iY9, {
                hookEventMetadata: c,
                totalHooksCount: TA,
                configDifference: v,
                restrictedByPolicy: K,
                onSelectEvent: (wA) => {
                    if (wA === "disable-all") nB("localSettings", {
                        disableAllHooks: !0
                    }), Q("All hooks have been disabled");
                    else {
                        let zA = id(wA, R);
                        if (zA !== void 0) Y({
                            mode: "select-matcher",
                            event: wA,
                            matcherMetadata: zA
                        });
                        else Y({
                            mode: "select-hook",
                            event: wA,
                            matcher: ""
                        })
                    }
                },
                onCancel: QA
            });
        case "select-matcher":
            return x6.createElement(aY9, {
                selectedEvent: Z.event,
                matchersForSelectedEvent: P,
                hooksByEventAndMatcher: j,
                eventDescription: c[Z.event].description,
                onSelect: (wA) => {
                    if (wA === null) Y({
                        mode: "add-matcher",
                        event: Z.event,
                        matcherMetadata: Z.matcherMetadata
                    });
                    else if ((j[Z.event]?.[wA] || []).length === 0) Y({
                        mode: "delete-matcher",
                        event: Z.event,
                        matcher: wA,
                        matcherMetadata: Z.matcherMetadata
                    });
                    else Y({
                        mode: "select-hook",
                        event: Z.event,
                        matcher: wA
                    })
                },
                onCancel: () => {
                    Y({
                        mode: "select-event"
                    })
                }
            });
        case "add-matcher":
            return x6.createElement(sY9, {
                selectedEvent: Z.event,
                newMatcher: F,
                onChangeNewMatcher: E,
                eventDescription: c[Z.event].description,
                matcherMetadata: Z.matcherMetadata,
                onCancel: () => {
                    Y({
                        mode: "select-matcher",
                        event: Z.event,
                        matcherMetadata: Z.matcherMetadata
                    }), E("")
                }
            });
        case "delete-matcher":
            return x6.createElement(QJ9, {
                selectedMatcher: Z.matcher,
                selectedEvent: Z.event,
                onDelete: s,
                onCancel: () => Y({
                    mode: "select-matcher",
                    event: Z.event,
                    matcherMetadata: Z.matcherMetadata
                })
            });
        case "select-hook":
            return x6.createElement(GJ9, {
                selectedEvent: Z.event,
                selectedMatcher: Z.matcher,
                hooksForSelectedMatcher: b,
                hookEventMetadata: c[Z.event],
                onSelect: (wA) => {
                    if (wA === null) Y({
                        mode: "add-hook",
                        event: Z.event,
                        matcher: Z.matcher
                    });
                    else Y({
                        mode: "delete-hook",
                        event: Z.event,
                        hook: wA
                    })
                },
                onCancel: () => {
                    let wA = id(Z.event, R);
                    if (wA !== void 0) Y({
                        mode: "select-matcher",
                        event: Z.event,
                        matcherMetadata: wA
                    });
                    else Y({
                        mode: "select-event"
                    })
                }
            });
        case "add-hook":
            return x6.createElement(eY9, {
                selectedEvent: Z.event,
                selectedMatcher: Z.matcher,
                eventDescription: VJ9(Z.event, R),
                fullDescription: c[Z.event].description,
                supportsMatcher: id(Z.event, R) !== void 0,
                command: H,
                onChangeCommand: D,
                onCancel: () => {
                    Y({
                        mode: "select-hook",
                        event: Z.event,
                        matcher: Z.matcher
                    }), D("")
                }
            });
        case "delete-hook":
            return x6.createElement(YJ9, {
                selectedHook: Z.hook,
                eventSupportsMatcher: id(Z.event, R) !== void 0,
                onDelete: g,
                onCancel: () => {
                    let {
                        event: wA,
                        hook: zA
                    } = Z;
                    Y({
                        mode: "select-hook",
                        event: wA,
                        matcher: zA.matcher || ""
                    })
                }
            })
    }
}

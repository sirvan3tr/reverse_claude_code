function x0({
    isDisabled: A = !1,
    hideIndexes: Q = !1,
    visibleOptionCount: B = 5,
    highlightText: G,
    options: Z,
    defaultValue: Y,
    onCancel: J,
    onChange: X,
    onFocus: I,
    defaultFocusValue: W,
    layout: K = "compact",
    disableSelection: V = !1,
    inlineDescriptions: H = !1,
    onUpFromFirstItem: D,
    onInputModeToggle: F
}) {
    let [E, z] = j9.useState(() => {
        let P = new Map;
        return Z.forEach((b) => {
            if (b.type === "input" && b.initialValue) P.set(b.value, b.initialValue)
        }), P
    }), $ = uKB({
        visibleOptionCount: B,
        options: Z,
        defaultValue: Y,
        onChange: X,
        onCancel: J,
        onFocus: I,
        focusValue: W
    });
    dKB({
        isDisabled: A,
        disableSelection: V || (Q ? "numeric" : !1),
        state: $,
        options: Z,
        isMultiSelect: !1,
        onUpFromFirstItem: D,
        onInputModeToggle: F
    });
    let L = {
        container: () => ({
            flexDirection: "column"
        }),
        highlightedText: () => ({
            bold: !0
        })
    };
    if (K === "expanded") {
        let P = $.options.length.toString().length;
        return j9.default.createElement(T, {
            ...L.container()
        }, $.visibleOptions.map((b, S) => {
            let u = b.index === $.visibleFromIndex,
                g = b.index === $.visibleToIndex - 1,
                s = $.visibleToIndex < Z.length,
                c = $.visibleFromIndex > 0,
                v = $.visibleFromIndex + S + 1,
                d = !A && $.focusedValue === b.value,
                e = $.value === b.value;
            if (b.type === "input") {
                let zA = E.has(b.value) ? E.get(b.value) : b.initialValue || "";
                return j9.default.createElement(aKA, {
                    key: String(b.value),
                    option: b,
                    isFocused: d,
                    isSelected: e,
                    shouldShowDownArrow: s && g,
                    shouldShowUpArrow: c && u,
                    maxIndexWidth: P,
                    index: v,
                    inputValue: zA,
                    onInputChange: (SA) => {
                        z((_A) => {
                            let YA = new Map(_A);
                            return YA.set(b.value, SA), YA
                        })
                    },
                    onSubmit: (SA) => {
                        if (SA.trim() || b.allowEmptySubmit) X?.(b.value);
                        else J()
                    },
                    onExit: J,
                    layout: "expanded",
                    showLabel: H
                })
            }
            let QA = b.label;
            if (typeof b.label === "string" && G && b.label.includes(G)) {
                let zA = b.label,
                    SA = zA.indexOf(G);
                QA = j9.default.createElement(j9.default.Fragment, null, zA.slice(0, SA), j9.default.createElement(C, {
                    ...L.highlightedText()
                }, G), zA.slice(SA + G.length))
            }
            let TA = b.disabled === !0,
                wA = TA ? void 0 : e ? "success" : d ? "suggestion" : void 0;
            return j9.default.createElement(T, {
                key: String(b.value),
                flexDirection: "column",
                flexShrink: 0
            }, j9.default.createElement(yi, {
                isFocused: d,
                isSelected: e,
                shouldShowDownArrow: s && g,
                shouldShowUpArrow: c && u
            }, j9.default.createElement(C, {
                dimColor: TA,
                color: wA
            }, QA)), b.description && j9.default.createElement(T, {
                paddingLeft: 2
            }, j9.default.createElement(C, {
                dimColor: TA || b.dimDescription !== !1,
                color: wA
            }, j9.default.createElement(_3, null, b.description))), j9.default.createElement(C, null, " "))
        }))
    }
    if (K === "compact-vertical") {
        let P = Q ? 0 : $.options.length.toString().length;
        return j9.default.createElement(T, {
            ...L.container()
        }, $.visibleOptions.map((b, S) => {
            let u = b.index === $.visibleFromIndex,
                g = b.index === $.visibleToIndex - 1,
                s = $.visibleToIndex < Z.length,
                c = $.visibleFromIndex > 0,
                v = $.visibleFromIndex + S + 1,
                d = !A && $.focusedValue === b.value,
                e = $.value === b.value;
            if (b.type === "input") {
                let wA = E.has(b.value) ? E.get(b.value) : b.initialValue || "";
                return j9.default.createElement(aKA, {
                    key: String(b.value),
                    option: b,
                    isFocused: d,
                    isSelected: e,
                    shouldShowDownArrow: s && g,
                    shouldShowUpArrow: c && u,
                    maxIndexWidth: P,
                    index: v,
                    inputValue: wA,
                    onInputChange: (zA) => {
                        z((SA) => {
                            let _A = new Map(SA);
                            return _A.set(b.value, zA), _A
                        })
                    },
                    onSubmit: (zA) => {
                        if (zA.trim() || b.allowEmptySubmit) X?.(b.value);
                        else J()
                    },
                    onExit: J,
                    layout: "compact",
                    showLabel: H
                })
            }
            let QA = b.label;
            if (typeof b.label === "string" && G && b.label.includes(G)) {
                let wA = b.label,
                    zA = wA.indexOf(G);
                QA = j9.default.createElement(j9.default.Fragment, null, wA.slice(0, zA), j9.default.createElement(C, {
                    ...L.highlightedText()
                }, G), wA.slice(zA + G.length))
            }
            let TA = b.disabled === !0;
            return j9.default.createElement(T, {
                key: String(b.value),
                flexDirection: "column",
                flexShrink: 0
            }, j9.default.createElement(yi, {
                isFocused: d,
                isSelected: e,
                shouldShowDownArrow: s && g,
                shouldShowUpArrow: c && u
            }, j9.default.createElement(j9.default.Fragment, null, !Q && j9.default.createElement(C, {
                dimColor: !0
            }, `${v}.`.padEnd(P + 1)), j9.default.createElement(C, {
                dimColor: TA,
                color: TA ? void 0 : e ? "success" : d ? "suggestion" : void 0
            }, QA))), b.description && j9.default.createElement(T, {
                paddingLeft: Q ? 2 : P + 4
            }, j9.default.createElement(C, {
                dimColor: TA || b.dimDescription !== !1,
                color: TA ? void 0 : e ? "success" : d ? "suggestion" : void 0
            }, j9.default.createElement(_3, null, b.description))))
        }))
    }
    let N = Q ? 0 : $.options.length.toString().length,
        M = $.visibleOptions.some((P) => P.type === "input"),
        R = !H && !M && $.visibleOptions.some((P) => P.description),
        j = $.visibleOptions.map((P, b) => {
            let S = P.index === $.visibleFromIndex,
                u = P.index === $.visibleToIndex - 1,
                g = $.visibleToIndex < Z.length,
                s = $.visibleFromIndex > 0,
                c = $.visibleFromIndex + b + 1,
                v = !A && $.focusedValue === P.value,
                d = $.value === P.value,
                e = P.disabled === !0,
                QA = P.label;
            if (typeof P.label === "string" && G && P.label.includes(G)) {
                let TA = P.label,
                    wA = TA.indexOf(G);
                QA = j9.default.createElement(j9.default.Fragment, null, TA.slice(0, wA), j9.default.createElement(C, {
                    ...L.highlightedText()
                }, G), TA.slice(wA + G.length))
            }
            return {
                option: P,
                index: c,
                label: QA,
                isFocused: v,
                isSelected: d,
                isOptionDisabled: e,
                shouldShowDownArrow: g && u,
                shouldShowUpArrow: s && S
            }
        });
    if (R) return j9.default.createElement(T, {
        ...L.container(),
        flexDirection: "row"
    }, j9.default.createElement(T, {
        flexDirection: "column",
        flexShrink: 0
    }, j.map((P) => {
        if (P.option.type === "input") return null;
        return j9.default.createElement(T, {
            key: String(P.option.value),
            flexDirection: "row",
            gap: 1
        }, P.isFocused ? j9.default.createElement(C, {
            color: "suggestion"
        }, G1.pointer) : P.shouldShowDownArrow ? j9.default.createElement(C, {
            dimColor: !0
        }, G1.arrowDown) : P.shouldShowUpArrow ? j9.default.createElement(C, {
            dimColor: !0
        }, G1.arrowUp) : j9.default.createElement(C, null, " "), j9.default.createElement(C, {
            dimColor: P.isOptionDisabled,
            color: P.isOptionDisabled ? void 0 : P.isSelected ? "success" : P.isFocused ? "suggestion" : void 0
        }, !Q && j9.default.createElement(C, {
            dimColor: !0
        }, `${P.index}.`.padEnd(N + 2)), P.label), P.isSelected && j9.default.createElement(C, {
            color: "success"
        }, G1.tick))
    })), j9.default.createElement(T, {
        flexDirection: "column",
        flexGrow: 1,
        marginLeft: 2
    }, j.map((P) => {
        if (P.option.type === "input") return null;
        return j9.default.createElement(C, {
            key: String(P.option.value),
            wrap: "wrap-trim",
            dimColor: P.isOptionDisabled || P.option.dimDescription !== !1,
            color: P.isOptionDisabled ? void 0 : P.isSelected ? "success" : P.isFocused ? "suggestion" : void 0
        }, j9.default.createElement(_3, null, P.option.description || ""))
    })));
    return j9.default.createElement(T, {
        ...L.container()
    }, $.visibleOptions.map((P, b) => {
        if (P.type === "input") {
            let TA = E.has(P.value) ? E.get(P.value) : P.initialValue || "",
                wA = P.index === $.visibleFromIndex,
                zA = P.index === $.visibleToIndex - 1,
                SA = $.visibleToIndex < Z.length,
                _A = $.visibleFromIndex > 0,
                YA = $.visibleFromIndex + b + 1,
                RA = !A && $.focusedValue === P.value,
                EA = $.value === P.value;
            return j9.default.createElement(aKA, {
                key: String(P.value),
                option: P,
                isFocused: RA,
                isSelected: EA,
                shouldShowDownArrow: SA && zA,
                shouldShowUpArrow: _A && wA,
                maxIndexWidth: N,
                index: YA,
                inputValue: TA,
                onInputChange: (xA) => {
                    z((DA) => {
                        let mA = new Map(DA);
                        return mA.set(P.value, xA), mA
                    })
                },
                onSubmit: (xA) => {
                    if (xA.trim() || P.allowEmptySubmit) X?.(P.value);
                    else J()
                },
                onExit: J,
                layout: "compact",
                showLabel: H
            })
        }
        let S = P.label;
        if (typeof P.label === "string" && G && P.label.includes(G)) {
            let TA = P.label,
                wA = TA.indexOf(G);
            S = j9.default.createElement(j9.default.Fragment, null, TA.slice(0, wA), j9.default.createElement(C, {
                ...L.highlightedText()
            }, G), TA.slice(wA + G.length))
        }
        let u = P.index === $.visibleFromIndex,
            g = P.index === $.visibleToIndex - 1,
            s = $.visibleToIndex < Z.length,
            c = $.visibleFromIndex > 0,
            v = $.visibleFromIndex + b + 1,
            d = !A && $.focusedValue === P.value,
            e = $.value === P.value,
            QA = P.disabled === !0;
        return j9.default.createElement(yi, {
            key: String(P.value),
            isFocused: d,
            isSelected: e,
            shouldShowDownArrow: s && g,
            shouldShowUpArrow: c && u
        }, j9.default.createElement(T, {
            flexDirection: "row",
            flexShrink: 0
        }, !Q && j9.default.createElement(C, {
            dimColor: !0
        }, `${v}.`.padEnd(N + 2)), j9.default.createElement(C, {
            dimColor: QA,
            color: QA ? void 0 : e ? "success" : d ? "suggestion" : void 0
        }, S, H && P.description && j9.default.createElement(C, {
            dimColor: QA || P.dimDescription !== !1
        }, " ", P.description))), !H && P.description && j9.default.createElement(T, {
            flexShrink: 99,
            marginLeft: 2
        }, j9.default.createElement(C, {
            wrap: "wrap-trim",
            dimColor: QA || P.dimDescription !== !1,
            color: QA ? void 0 : e ? "success" : d ? "suggestion" : void 0
        }, j9.default.createElement(_3, null, P.description))))
    }))
}

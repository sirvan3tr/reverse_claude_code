function oDA({
    onThemeSelect: A,
    showIntroText: Q = !1,
    helpText: B = "",
    showHelpTextBelow: G = !1,
    hideEscToCancel: Z = !1,
    skipExitHandling: Y = !1,
    onCancel: J
}) {
    let [X] = A2(), {
        columns: I
    } = KB(), W = rZ0(), K = W === null ? z72(X) : null, {
        setPreviewTheme: V,
        savePreview: H,
        cancelPreview: D
    } = Ll1(), [F, E] = LQ(), z = F.settings.syntaxHighlightingDisabled ?? !1;
    x1((M, R) => {
        if (R.ctrl && M === "t" && W === null) {
            let j = !z;
            nB("userSettings", {
                syntaxHighlightingDisabled: j
            }), E((P) => ({
                ...P,
                settings: {
                    ...P.settings,
                    syntaxHighlightingDisabled: j
                }
            }))
        }
    });
    let $ = xQ(Y ? () => {} : void 0),
        N = z4.createElement(T, {
            flexDirection: "column",
            gap: 1
        }, z4.createElement(T, {
            flexDirection: "column",
            gap: 1,
            marginX: 1
        }, Q ? z4.createElement(C, null, "Let's get started.") : z4.createElement(C, {
            bold: !0,
            color: "permission"
        }, "Theme"), z4.createElement(T, {
            flexDirection: "column"
        }, z4.createElement(C, {
            bold: !0
        }, "Choose the text style that looks best with your terminal"), B && !G && z4.createElement(C, {
            dimColor: !0
        }, B)), z4.createElement(x0, {
            options: [{
                label: "Dark mode",
                value: "dark"
            }, {
                label: "Light mode",
                value: "light"
            }, {
                label: "Dark mode (colorblind-friendly)",
                value: "dark-daltonized"
            }, {
                label: "Light mode (colorblind-friendly)",
                value: "light-daltonized"
            }, {
                label: "Dark mode (ANSI colors only)",
                value: "dark-ansi"
            }, {
                label: "Light mode (ANSI colors only)",
                value: "light-ansi"
            }],
            onFocus: (M) => {
                V(M)
            },
            onChange: (M) => {
                H(), A(M)
            },
            onCancel: Y ? () => {
                D(), J?.()
            } : async () => {
                D(), await j8(0)
            },
            visibleOptionCount: 6,
            defaultValue: X,
            defaultFocusValue: X
        })), z4.createElement(T, {
            flexDirection: "column",
            width: "100%"
        }, z4.createElement(T, {
            flexDirection: "column",
            borderTop: !0,
            borderBottom: !0,
            borderLeft: !1,
            borderRight: !1,
            borderStyle: "dashed",
            borderColor: "subtle",
            borderDimColor: !0
        }, z4.createElement(JL, {
            patch: {
                oldStart: 1,
                newStart: 1,
                oldLines: 3,
                newLines: 3,
                lines: [" function greet() {", '-  console.log("Hello, World!");', '+  console.log("Hello, Claude!");', " }"]
            },
            dim: !1,
            filePath: "demo.js",
            firstLine: null,
            width: I
        })), z4.createElement(C, {
            dimColor: !0
        }, " ", W === "env" ? `Syntax highlighting disabled (via CLAUDE_CODE_SYNTAX_HIGHLIGHT=${process.env.CLAUDE_CODE_SYNTAX_HIGHLIGHT})` : W === "build" ? "Syntax highlighting available only in native build" : z ? "Syntax highlighting disabled (ctrl+t to enable)" : K ? `Syntax theme: ${K.theme}${K.source?` (from ${K.source})`:""} (ctrl+t to disable)` : "Syntax highlighting enabled (ctrl+t to disable)")));
    if (!Q) return z4.createElement(z4.Fragment, null, z4.createElement(T, {
        flexDirection: "column"
    }, N), z4.createElement(T, {
        marginX: 1,
        marginTop: 1
    }, G && B && z4.createElement(T, {
        marginLeft: 3
    }, z4.createElement(C, {
        dimColor: !0
    }, B)), !Z && z4.createElement(T, null, z4.createElement(C, {
        dimColor: !0,
        italic: !0
    }, $.pending ? z4.createElement(z4.Fragment, null, "Press ", $.keyName, " again to exit") : z4.createElement(uB, null, z4.createElement(M0, {
        shortcut: "Enter",
        action: "select"
    }), z4.createElement(M0, {
        shortcut: "Esc",
        action: "cancel"
    }))))));
    return N
}

function EH9({
    onDone: A
}) {
    let [Q, B] = W8.useState(0), G = pU(), [Z, Y] = A2();
    W8.useEffect(() => {
        n("tengu_began_setup", {
            oauthEnabled: G
        })
    }, [G]);

    function J() {
        if (Q < D.length - 1) {
            let F = Q + 1;
            B(F), n("tengu_onboarding_step", {
                oauthEnabled: G,
                stepId: D[F]?.id
            })
        } else A()
    }

    function X(F) {
        Y(F), J()
    }
    let I = xQ();
    x1(async (F, E) => {
        let z = D[Q];
        if (E.return && z && z.id === "security")
            if (Q === D.length - 1) {
                A();
                return
            } else J();
        else if (E.escape && z?.id === "terminal-setup") J()
    });
    let W = W8.default.createElement(oDA, {
            initialTheme: Z,
            onThemeSelect: X,
            showIntroText: !0,
            helpText: "To change this later, run /theme",
            hideEscToCancel: !0,
            skipExitHandling: !0
        }),
        K = W8.default.createElement(T, {
            flexDirection: "column",
            gap: 1,
            paddingLeft: 1
        }, W8.default.createElement(C, {
            bold: !0
        }, "Security notes:"), W8.default.createElement(T, {
            flexDirection: "column",
            width: 70
        }, W8.default.createElement(FLA, null, W8.default.createElement(FLA.Item, null, W8.default.createElement(C, null, "Claude can make mistakes"), W8.default.createElement(C, {
            dimColor: !0,
            wrap: "wrap"
        }, "You should always review Claude's responses, especially when", W8.default.createElement(IW, null), "running code.", W8.default.createElement(IW, null))), W8.default.createElement(FLA.Item, null, W8.default.createElement(C, null, "Due to prompt injection risks, only use it with code you trust"), W8.default.createElement(C, {
            dimColor: !0,
            wrap: "wrap"
        }, "For more details see:", W8.default.createElement(IW, null), W8.default.createElement(X9, {
            url: "https://code.claude.com/docs/en/security"
        }))))), W8.default.createElement(l4A, null)),
        V = W8.default.createElement(DH9, {
            onSuccess: J
        }),
        H = W8.useMemo(() => {
            if (!process.env.ANTHROPIC_API_KEY) return "";
            let F = LN(process.env.ANTHROPIC_API_KEY);
            if ($D1(F) === "new") return F
        }, []),
        D = [];
    if (G) D.push({
        id: "preflight",
        component: V
    });
    if (D.push({
            id: "theme",
            component: W
        }), G) D.push({
        id: "oauth",
        component: W8.default.createElement(Fr, {
            onDone: J
        })
    });
    if (H) D.push({
        id: "api-key",
        component: W8.default.createElement(cD1, {
            customApiKeyTruncated: H,
            onDone: J
        })
    });
    if (D.push({
            id: "security",
            component: K
        }), CLA()) D.push({
        id: "terminal-setup",
        component: W8.default.createElement(T, {
            flexDirection: "column",
            gap: 1,
            paddingLeft: 1
        }, W8.default.createElement(C, {
            bold: !0
        }, "Use Claude Code's terminal setup?"), W8.default.createElement(T, {
            flexDirection: "column",
            width: 70,
            gap: 1
        }, W8.default.createElement(C, null, "For the optimal coding experience, enable the recommended settings", W8.default.createElement(IW, null), "for your terminal:", " ", DQ.terminal === "Apple_Terminal" ? "Option+Enter for newlines and visual bell" : "Shift+Enter for newlines"), W8.default.createElement(x0, {
            options: [{
                label: "Yes, use recommended settings",
                value: "install"
            }, {
                label: "No, maybe later with /terminal-setup",
                value: "no"
            }],
            onChange: (F) => {
                if (F === "install") Si1(Z).then(() => {
                    J()
                });
                else J()
            },
            onCancel: () => J()
        }), W8.default.createElement(C, {
            dimColor: !0
        }, I.pending ? W8.default.createElement(W8.default.Fragment, null, "Press ", I.keyName, " again to exit") : W8.default.createElement(W8.default.Fragment, null, "Enter to confirm · Esc to skip"))))
    });
    return W8.default.createElement(T, {
        flexDirection: "column"
    }, W8.default.createElement(Si, {
        items: [W8.default.createElement(nD1, {
            key: "welcome"
        })]
    }, (F) => F), W8.default.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, D[Q]?.component, I.pending && W8.default.createElement(T, {
        padding: 1
    }, W8.default.createElement(C, {
        dimColor: !0
    }, "Press ", I.keyName, " again to exit"))))
}

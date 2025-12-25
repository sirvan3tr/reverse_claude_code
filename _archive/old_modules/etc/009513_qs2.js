function qs2({
    isBeforeFirstMessage: A
}) {
    let Q = gr2(A),
        B = ar2(),
        G = b1().oauthAccount?.displayName ?? "",
        Z = rr2(3),
        {
            columns: Y
        } = KB(),
        J = uDB(),
        X = _B.isSandboxingEnabled(),
        I = vK1(),
        W = Us2(),
        K = U$(),
        [V] = LQ(),
        H = b1(),
        D = H.oauthAccount?.organizationName,
        F = K.companyAnnouncements,
        [E] = jkA.useState(() => F && F.length > 0 ? H.numStartups === 1 ? F[0] : F[Math.floor(Math.random() * F.length)] : void 0),
        {
            hasReleaseNotes: z
        } = NkA(H.lastReleaseNotesSeen);
    jkA.useEffect(() => {
        if (b1().lastReleaseNotesSeen === {
                ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
                PACKAGE_URL: "@anthropic-ai/claude-code",
                README_URL: "https://code.claude.com/docs/en/overview",
                VERSION: "2.0.76",
                FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
                BUILD_TIME: "2025-12-22T23:56:12Z"
            }.VERSION) return;
        if (d0((_A) => {
                if (_A.lastReleaseNotesSeen === {
                        ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
                        PACKAGE_URL: "@anthropic-ai/claude-code",
                        README_URL: "https://code.claude.com/docs/en/overview",
                        VERSION: "2.0.76",
                        FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
                        BUILD_TIME: "2025-12-22T23:56:12Z"
                    }.VERSION) return _A;
                return {
                    ..._A,
                    lastReleaseNotesSeen: {
                        ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
                        PACKAGE_URL: "@anthropic-ai/claude-code",
                        README_URL: "https://code.claude.com/docs/en/overview",
                        VERSION: "2.0.76",
                        FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
                        BUILD_TIME: "2025-12-22T23:56:12Z"
                    }.VERSION
                }
            }), J) mDB()
    }, [H, J]), jkA.useEffect(() => {
        if (I && !J) kK1()
    }, [I, J]);
    let {
        version: $,
        cwd: L,
        modelDisplayName: N,
        billingType: M,
        agentName: R
    } = PK1(), j = V.agent ?? R, P = r5(N, sU0 - 20);
    if (!z && !J && !F0(process.env.CLAUDE_CODE_FORCE_FULL_LOGO)) return bQ.createElement(bQ.Fragment, null, bQ.createElement(T, null), bQ.createElement(Es2, null), S8A() && bQ.createElement(T, {
        paddingLeft: 2,
        flexDirection: "column"
    }, bQ.createElement(C, {
        color: "warning"
    }, "Debug mode enabled"), bQ.createElement(C, {
        dimColor: !0
    }, "Logging to: ", Lx() ? "stderr" : dt())), bQ.createElement(oU0, null), W && bQ.createElement(T, {
        paddingLeft: 2
    }, bQ.createElement(rU0, null)), E && bQ.createElement(T, {
        paddingLeft: 2,
        flexDirection: "column"
    }, D && bQ.createElement(C, {
        dimColor: !0
    }, "Message from ", D, ":"), bQ.createElement(C, null, E)), !1, !1);
    let b = cr2(Y),
        S = b1().theme,
        u = ` ${sQ("claude",S)("Claude Code")} ${sQ("inactive",S)(`v${$}`)} `,
        g = sQ("claude", S)(" Claude Code ");
    if (b === "compact") {
        let _A = TK1(G);
        if (_A.length > Y - 4) _A = TK1(null);
        let YA = " · ",
            RA = j ? Y - 4 - j.length - YA.length : Y - 4,
            EA = OkA(L, Math.max(RA, 10));
        return bQ.createElement(bQ.Fragment, null, bQ.createElement(T, {
            flexDirection: "column",
            borderStyle: "round",
            borderColor: "claude",
            borderText: {
                content: g,
                position: "top",
                align: "start",
                offset: 1
            },
            paddingX: 1,
            paddingY: 1,
            alignItems: "center",
            width: Y
        }, bQ.createElement(C, {
            bold: !0
        }, _A), bQ.createElement(T, {
            marginY: 1
        }, bQ.createElement(T, {
            height: 5,
            flexDirection: "column",
            justifyContent: "flex-end"
        }, bQ.createElement(T, {
            marginBottom: Q
        }, bQ.createElement(nU0, null)))), bQ.createElement(C, {
            dimColor: !0
        }, P), bQ.createElement(C, {
            dimColor: !0
        }, M), bQ.createElement(C, {
            dimColor: !0
        }, j ? `${j} · ${EA}` : EA)), X && bQ.createElement(T, {
            marginTop: 1,
            flexDirection: "column"
        }, bQ.createElement(C, {
            color: "warning"
        }, "Your bash commands will be sandboxed. Disable with /sandbox.")))
    }
    let s = TK1(G),
        c = D ? `${P} · ${M} · ${D}` : `${P} · ${M}`,
        v = " · ",
        d = j ? sU0 - j.length - v.length : sU0,
        e = OkA(L, Math.max(d, 10)),
        QA = j ? `${j} · ${e}` : e,
        TA = ir2(s, QA, c),
        {
            leftWidth: wA,
            rightWidth: zA
        } = lr2(Y, b, TA);
    return bQ.createElement(bQ.Fragment, null, bQ.createElement(T, null), bQ.createElement(T, {
        flexDirection: "column",
        borderStyle: "round",
        borderColor: "claude",
        borderText: {
            content: u,
            position: "top",
            align: "start",
            offset: 3
        }
    }, bQ.createElement(T, {
        flexDirection: b === "horizontal" ? "row" : "column",
        paddingX: 1,
        gap: 1
    }, bQ.createElement(T, {
        flexDirection: "column",
        width: wA,
        justifyContent: "space-between",
        alignItems: "center",
        minHeight: 9
    }, bQ.createElement(T, {
        marginTop: 1
    }, bQ.createElement(C, {
        bold: !0
    }, s)), bQ.createElement(T, {
        height: 5,
        flexDirection: "column",
        justifyContent: "flex-end"
    }, bQ.createElement(T, {
        marginBottom: Q
    }, bQ.createElement(nU0, null))), bQ.createElement(T, {
        flexDirection: "column",
        alignItems: "center"
    }, bQ.createElement(C, {
        dimColor: !0
    }, c), bQ.createElement(C, {
        dimColor: !0
    }, QA))), b === "horizontal" && bQ.createElement($8, {
        orientation: "vertical",
        dividerColor: "claude"
    }), b === "horizontal" && bQ.createElement(Qs2, {
        feeds: J ? [Zs2(Mi1()), xK1(B)] : I ? [xK1(B), Ys2()] : [xK1(B), Gs2(Z)],
        maxWidth: zA
    }))), S8A() && bQ.createElement(T, {
        paddingLeft: 2,
        flexDirection: "column"
    }, bQ.createElement(C, {
        color: "warning"
    }, "Debug mode enabled"), bQ.createElement(C, {
        dimColor: !0
    }, "Logging to: ", Lx() ? "stderr" : dt())), bQ.createElement(oU0, null), W && bQ.createElement(T, {
        paddingLeft: 2
    }, bQ.createElement(rU0, null)), E && bQ.createElement(T, {
        paddingLeft: 2,
        flexDirection: "column"
    }, D && bQ.createElement(C, {
        dimColor: !0
    }, "Message from ", D, ":"), bQ.createElement(C, null, E)), X && bQ.createElement(T, {
        paddingLeft: 2,
        flexDirection: "column"
    }, bQ.createElement(C, {
        color: "warning"
    }, "Your bash commands will be sandboxed. Disable with /sandbox.")), !1, !1)
}

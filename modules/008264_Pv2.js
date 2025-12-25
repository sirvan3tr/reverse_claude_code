function Pv2({
    messages: A,
    onPreRestore: Q,
    onRestoreMessage: B,
    onRestoreCode: G,
    onClose: Z
}) {
    let [Y] = LQ(), [J, X] = Aq.useState(void 0), I = oG(), W = Aq.useMemo(Du5, []), K = Aq.useMemo(() => [...A.filter(yr), {
        ...f0({
            content: ""
        }),
        uuid: W
    }], [A, W]), [V, H] = Aq.useState(K.length - 1), D = Math.max(0, Math.min(V - Math.floor(oF0 / 2), K.length - oF0)), F = K.length > 1, [E, z] = Aq.useState(void 0), [$, L] = Aq.useState(void 0), [N, M] = Aq.useState(!1), [R, j] = Aq.useState("both");
    Aq.useEffect(() => {
        n("tengu_message_selector_opened", {})
    }, []);
    async function P(v) {
        let d = A.indexOf(v),
            e = A.length - 1 - d;
        if (n("tengu_message_selector_selected", {
                index_from_end: e,
                message_type: v.type,
                is_current_prompt: !1
            }), !A.includes(v)) {
            Z();
            return
        }
        if (I) {
            z(v);
            let QA = oZ0(Y.fileHistory, v.uuid);
            L(QA)
        } else {
            Q(), M(!0);
            try {
                await B(v), M(!1), Z()
            } catch (QA) {
                t(QA), M(!1), X(`Failed to restore the conversation:
${QA}`)
            }
        }
    }
    async function b(v) {
        if (n("tengu_message_selector_restore_option_selected", {
                option: v
            }), !E) {
            X("Message not found.");
            return
        }
        if (v === "nevermind") {
            z(void 0);
            return
        }
        Q(), M(!0), X(void 0);
        let d = null,
            e = null;
        if (v === "code" || v === "both") try {
            await G(E)
        } catch (QA) {
            d = QA, t(d)
        }
        if (v === "conversation" || v === "both") try {
            await B(E)
        } catch (QA) {
            e = QA, t(e)
        }
        if (M(!1), z(void 0), e && d) X(`Failed to restore the conversation and code:
${e}
${d}`);
        else if (e) X(`Failed to restore the conversation:
${e}`);
        else if (d) X(`Failed to restore the code:
${d}`);
        else Z()
    }
    let S = xQ();

    function u() {
        n("tengu_message_selector_cancelled", {}), Z()
    }
    x1((v, d) => {
        if (d.escape) {
            u();
            return
        }
        if (N || J || E || !F) return;
        let e = () => H((zA) => Math.max(0, zA - 1)),
            QA = () => H((zA) => Math.min(K.length - 1, zA + 1)),
            TA = () => H(0),
            wA = () => H(K.length - 1);
        if (d.return) {
            P(K[V]);
            return
        }
        if (d.upArrow)
            if (d.ctrl || d.shift || d.meta) TA();
            else e();
        if (d.downArrow)
            if (d.ctrl || d.shift || d.meta) wA();
            else QA();
        if (v === "k") e();
        if (v === "j") QA();
        if (v === "K") TA();
        if (v === "J") wA()
    });
    let [g, s] = Aq.useState({});
    Aq.useEffect(() => {
        async function v() {
            if (!I) return;
            Promise.all(K.map(async (d, e) => {
                if (d.uuid !== W) {
                    let QA = K71(Y.fileHistory, d.uuid),
                        TA = K.at(e + 1),
                        wA = QA ? Cu5(A, d.uuid, TA?.uuid !== W ? TA?.uuid : void 0) : void 0;
                    if (wA !== void 0) s((zA) => ({
                        ...zA,
                        [e]: wA
                    }));
                    else s((zA) => ({
                        ...zA,
                        [e]: void 0
                    }))
                }
            }))
        }
        v()
    }, [K, A, W, Y.fileHistory, I, s]);
    let c = I && $?.filesChanged && $.filesChanged.length > 0;
    return g0.createElement(T, {
        flexDirection: "column",
        width: "100%"
    }, g0.createElement($8, {
        dividerColor: "suggestion"
    }), g0.createElement(T, {
        flexDirection: "column",
        marginX: 1,
        gap: 1
    }, g0.createElement(C, {
        bold: !0,
        color: "suggestion"
    }, "Rewind"), J && g0.createElement(g0.Fragment, null, g0.createElement(C, {
        color: "error"
    }, "Error: ", J)), !F && g0.createElement(g0.Fragment, null, g0.createElement(C, null, "Nothing to rewind to yet.")), !J && E && F && g0.createElement(g0.Fragment, null, g0.createElement(C, null, "Confirm you want to restore", " ", !$ && "the conversation ", "to the point before you sent this message:"), g0.createElement(T, {
        flexDirection: "column",
        paddingLeft: 1,
        borderStyle: "single",
        borderRight: !1,
        borderTop: !1,
        borderBottom: !1,
        borderLeft: !0,
        borderLeftDimColor: !0
    }, g0.createElement(Tv2, {
        userMessage: E,
        color: "text",
        isCurrent: !1
    }), g0.createElement(C, {
        dimColor: !0
    }, "(", I1A(new Date(E.timestamp)), ")")), g0.createElement(T, {
        flexDirection: "column"
    }, R === "both" || R === "conversation" ? g0.createElement(C, {
        dimColor: !0
    }, "The conversation will be forked.") : g0.createElement(C, {
        dimColor: !0
    }, "The conversation will be unchanged."), c && (R === "both" || R === "code") ? g0.createElement(zu5, {
        diffStatsForRestore: $
    }) : g0.createElement(C, {
        dimColor: !0
    }, "The code will be unchanged.")), g0.createElement(x0, {
        isDisabled: N,
        options: c ? Fu5 : Eu5,
        defaultFocusValue: c ? "both" : "conversation",
        onFocus: (v) => j(v),
        onChange: (v) => b(v),
        onCancel: () => z(void 0)
    }), c && g0.createElement(T, {
        marginBottom: 1
    }, g0.createElement(C, {
        dimColor: !0
    }, G1.warning, " Rewinding does not affect files edited manually or via bash."))), !J && !E && F && g0.createElement(g0.Fragment, null, I ? g0.createElement(C, null, "Restore the code and/or conversation to the point before…") : g0.createElement(C, null, "Restore and fork the conversation to the point before…"), g0.createElement(T, {
        width: "100%",
        flexDirection: "column"
    }, K.slice(D, D + oF0).map((v, d) => {
        let e = D + d,
            QA = e === V,
            TA = v.uuid === W,
            wA = e in g,
            zA = g[e],
            SA = zA?.filesChanged && zA.filesChanged.length;
        return g0.createElement(T, {
            key: v.uuid,
            height: I ? 3 : 2,
            overflow: "hidden",
            width: "100%",
            flexDirection: "row"
        }, g0.createElement(T, {
            width: 2,
            minWidth: 2
        }, QA ? g0.createElement(C, {
            color: "permission",
            bold: !0
        }, G1.pointer, " ") : g0.createElement(C, null, "  ")), g0.createElement(T, {
            flexDirection: "column"
        }, g0.createElement(T, {
            flexShrink: 1,
            height: 1,
            overflow: "hidden"
        }, g0.createElement(Tv2, {
            userMessage: v,
            color: QA ? "suggestion" : void 0,
            isCurrent: TA,
            paddingRight: 10
        })), I && wA && g0.createElement(T, {
            height: 1,
            flexDirection: "row"
        }, zA ? g0.createElement(g0.Fragment, null, g0.createElement(C, {
            dimColor: !QA,
            color: "inactive"
        }, SA ? g0.createElement(g0.Fragment, null, SA === 1 && zA.filesChanged[0] ? `${bHA.basename(zA.filesChanged[0])} ` : `${SA} files changed `, g0.createElement(Sv2, {
            diffStats: zA
        })) : g0.createElement(g0.Fragment, null, "No code changes"))) : g0.createElement(C, {
            dimColor: !0,
            color: "warning"
        }, G1.warning, " No code restore"))))
    }))), g0.createElement(C, {
        dimColor: !0,
        italic: !0
    }, S.pending ? g0.createElement(g0.Fragment, null, "Press ", S.keyName, " again to exit") : g0.createElement(g0.Fragment, null, !J && F && "Enter to continue · ", "Esc to exit"))))
}


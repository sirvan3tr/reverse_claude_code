function yY9({
    onDone: A
}) {
    let [Q, B] = A6A.useState(!0), [G, Z] = A6A.useState([]), [Y, J] = A6A.useState(!1), [X, I] = A6A.useState(null), W = xQ(() => A("Guest passes dialog dismissed", {
        display: "system"
    }));
    if (x1((D, F) => {
            if (F.escape) A("Guest passes dialog dismissed", {
                display: "system"
            });
            if (F.return && X)(async () => {
                if (await _s(X)) n("tengu_guest_passes_link_copied", {}), A("Referral link copied to clipboard!");
                else A(yH1(), {
                    display: "system"
                })
            })()
        }), A6A.useEffect(() => {
            async function D() {
                try {
                    let F = await RkA();
                    if (!F || !F.eligible) {
                        J(!1), B(!1);
                        return
                    }
                    if (J(!0), F.referral_code_details?.referral_link) I(F.referral_code_details.referral_link);
                    let E;
                    try {
                        E = await Ws2()
                    } catch (N) {
                        t(N), J(!1), B(!1);
                        return
                    }
                    let z = E.redemptions || [],
                        $ = E.limit || 3,
                        L = [];
                    for (let N = 0; N < $; N++) {
                        let M = z[N];
                        L.push({
                            passNumber: N + 1,
                            isAvailable: !M
                        })
                    }
                    Z(L), B(!1)
                } catch (F) {
                    t(F), J(!1), B(!1)
                }
            }
            D()
        }, []), Q) return F2.createElement(T, {
        flexDirection: "column",
        marginTop: 1,
        gap: 1
    }, F2.createElement(C, {
        dimColor: !0
    }, "Loading guest pass information…"), F2.createElement(C, {
        dimColor: !0,
        italic: !0
    }, W.pending ? F2.createElement(F2.Fragment, null, "Press ", W.keyName, " again to exit") : F2.createElement(F2.Fragment, null, "Esc to cancel")));
    if (!Y) return F2.createElement(T, {
        flexDirection: "column",
        marginTop: 1,
        gap: 1
    }, F2.createElement(C, null, "Guest passes are not currently available."), F2.createElement(C, {
        dimColor: !0,
        italic: !0
    }, W.pending ? F2.createElement(F2.Fragment, null, "Press ", W.keyName, " again to exit") : F2.createElement(F2.Fragment, null, "Esc to cancel")));
    let K = G.filter((D) => D.isAvailable).length,
        V = [...G].sort((D, F) => +F.isAvailable - +D.isAvailable),
        H = (D) => {
            if (!D.isAvailable) return F2.createElement(T, {
                key: D.passNumber,
                flexDirection: "column",
                marginRight: 1
            }, F2.createElement(C, {
                dimColor: !0
            }, "┌─────────╱"), F2.createElement(C, {
                dimColor: !0
            }, " ) CC ✻ ┊╱"), F2.createElement(C, {
                dimColor: !0
            }, "└───────╱"));
            return F2.createElement(T, {
                key: D.passNumber,
                flexDirection: "column",
                marginRight: 1
            }, F2.createElement(C, null, "┌──────────┐"), F2.createElement(C, null, " ) CC ", F2.createElement(C, {
                color: "claude"
            }, "✻"), " ┊ ( "), F2.createElement(C, null, "└──────────┘"))
        };
    return F2.createElement(T, {
        flexDirection: "column",
        marginTop: 1,
        gap: 1
    }, F2.createElement(C, {
        color: "permission"
    }, "Guest passes · ", K, " left"), F2.createElement(T, {
        flexDirection: "row",
        marginLeft: 2
    }, V.map((D) => H(D))), X && F2.createElement(T, {
        marginLeft: 2
    }, F2.createElement(C, null, X)), F2.createElement(T, {
        flexDirection: "column",
        marginLeft: 2
    }, F2.createElement(C, {
        dimColor: !0
    }, "Share a free week of Claude Code with friends.")), F2.createElement(T, null, F2.createElement(C, {
        dimColor: !0,
        italic: !0
    }, W.pending ? F2.createElement(F2.Fragment, null, "Press ", W.keyName, " again to exit") : F2.createElement(F2.Fragment, null, "Enter to copy link · Esc to cancel"))))
}

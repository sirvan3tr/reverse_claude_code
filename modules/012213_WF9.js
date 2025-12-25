function WF9({
    onSelect: A,
    onCancel: Q,
    isEmbedded: B = !1
}) {
    let {
        rows: G
    } = KB(), [Z, Y] = j4.useState([]), [J, X] = j4.useState(null), [I, W] = j4.useState(!0), [K, V] = j4.useState(null), [H, D] = j4.useState(!1), [F, E] = j4.useState(!1), z = j4.useCallback(async () => {
        try {
            W(!0), V(null);
            let b = await WP();
            X(b), k(`Current repository: ${b||"not detected"}`);
            let S = await aA2(),
                u = S;
            if (b) u = S.filter((s) => {
                if (!s.repo) return !1;
                return `${s.repo.owner.login}/${s.repo.name}` === b
            }), k(`Filtered ${u.length} sessions for repo ${b} from ${S.length} total`);
            let g = [...u].sort((s, c) => {
                let v = new Date(s.updated_at);
                return new Date(c.updated_at).getTime() - v.getTime()
            });
            Y(g)
        } catch (b) {
            let S = b instanceof Error ? b.message : String(b);
            k(`Error loading code sessions: ${S}`), V(yK7(S))
        } finally {
            W(!1), D(!1)
        }
    }, []), $ = () => {
        D(!0), z()
    };
    x1((b, S) => {
        if (S.escape || S.ctrl && b === "c") {
            Q();
            return
        }
        if (S.ctrl && b === "r" && K) {
            $();
            return
        }
        if (K !== null && S.return) {
            Q();
            return
        }
    });
    let L = j4.useCallback(() => {
        E(!0), z()
    }, [E, z]);
    if (!F) return j4.default.createElement(zJ1, {
        onComplete: L
    });
    if (I) return j4.default.createElement(T, {
        flexDirection: "column",
        padding: 1
    }, j4.default.createElement(T, {
        flexDirection: "row"
    }, j4.default.createElement(b9, null), j4.default.createElement(C, {
        bold: !0
    }, "Loading Claude Code sessions…")), j4.default.createElement(C, {
        dimColor: !0
    }, H ? "Retrying…" : "Fetching your Claude Code sessions…"));
    if (K) return j4.default.createElement(T, {
        flexDirection: "column",
        padding: 1
    }, j4.default.createElement(C, {
        bold: !0,
        color: "error"
    }, "Error loading Claude Code sessions"), vK7(K), j4.default.createElement(C, {
        dimColor: !0
    }, "Press ", j4.default.createElement(C, {
        bold: !0
    }, "Ctrl+R"), " to retry · Press ", j4.default.createElement(C, {
        bold: !0
    }, "Esc"), " ", "to cancel"));
    if (Z.length === 0) return j4.default.createElement(T, {
        flexDirection: "column",
        padding: 1
    }, j4.default.createElement(C, {
        bold: !0
    }, "No Claude Code sessions found", J && j4.default.createElement(C, null, " for ", J)), j4.default.createElement(T, {
        marginTop: 1
    }, j4.default.createElement(C, {
        dimColor: !0
    }, "Press ", j4.default.createElement(C, {
        bold: !0
    }, "Esc"), " to cancel")));
    let N = Z.map((b) => ({
            ...b,
            timeString: VrA(new Date(b.updated_at))
        })),
        M = Math.max(IF9.length, ...N.map((b) => b.timeString.length)),
        R = N.map(({
            timeString: b,
            title: S,
            id: u
        }) => {
            return {
                label: `${b.padEnd(M," ")}  ${S}`,
                value: u
            }
        }),
        j = B ? Math.min(Z.length + 7, G - 6) : G - 1,
        P = B ? Math.min(Z.length, 12) : Math.min(Z.length, G - 6);
    return j4.default.createElement(T, {
        flexDirection: "column",
        padding: 1,
        height: j
    }, j4.default.createElement(C, {
        bold: !0
    }, "Select a session to resume", J && j4.default.createElement(C, {
        dimColor: !0
    }, " (", J, ")"), ":"), j4.default.createElement(T, {
        flexDirection: "column",
        marginY: 1,
        flexGrow: 1
    }, j4.default.createElement(T, {
        marginLeft: 2
    }, j4.default.createElement(C, {
        bold: !0
    }, IF9.padEnd(M, " "), xK7, "Session Title")), j4.default.createElement(x0, {
        visibleOptionCount: P,
        options: R,
        onCancel: () => {},
        onChange: (b) => {
            let S = Z.find((u) => u.id === b);
            if (S) A(S)
        }
    })), j4.default.createElement(T, {
        flexDirection: "row"
    }, j4.default.createElement(C, {
        dimColor: !0
    }, j4.default.createElement(uB, null, j4.default.createElement(M0, {
        shortcut: "↑/↓",
        action: "select"
    }), j4.default.createElement(M0, {
        shortcut: "Enter",
        action: "confirm"
    }), j4.default.createElement(M0, {
        shortcut: "Esc",
        action: "cancel"
    })))))
}


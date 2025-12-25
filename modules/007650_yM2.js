function yM2({
    mode: A,
    elapsedTimeMs: Q,
    spinnerTip: B,
    currentResponseLength: G,
    overrideColor: Z,
    overrideShimmerColor: Y,
    overrideMessage: J,
    spinnerSuffix: X,
    verbose: I,
    todos: W,
    hasActiveTools: K = !1
}) {
    let V = bP5(),
        [H, D] = qL.useState(0),
        [F, E] = qL.useState(0),
        [z] = LQ(),
        {
            isConnected: $
        } = _V0(),
        {
            columns: L
        } = KB(),
        N = dY1(),
        [M, R] = qL.useState(null),
        j = qL.useRef(null);
    qL.useEffect(() => {
        let $1 = null,
            a1 = null;
        if (A === "thinking") {
            if (j.current === null) j.current = Date.now(), R("thinking")
        } else if (j.current !== null) {
            let z0 = Date.now() - j.current,
                m0 = Date.now() - j.current,
                j0 = Math.max(0, 2000 - m0);
            j.current = null;
            let FA = () => {
                R(z0), a1 = setTimeout(() => R(null), 2000)
            };
            if (j0 > 0) $1 = setTimeout(FA, j0);
            else FA()
        }
        return () => {
            if ($1) clearTimeout($1);
            if (a1) clearTimeout(a1)
        }
    }, [A]);
    let P = W?.find(($1) => $1.status === "in_progress"),
        b = W?.find(($1) => $1.status === "pending"),
        [S] = qL.useState(() => Je(V)),
        u = (J ?? P?.activeForm ?? S) + "…",
        {
            isStalled: g,
            stalledIntensity: s
        } = gV0(G, K),
        c = pxA(A, u, $, g),
        v = hV0(A),
        d = qL.useRef(G);
    qL.useEffect(() => {
        let $1 = "spinner-" + A;
        return hxA.startCLIActivity($1), () => {
            hxA.endCLIActivity($1)
        }
    }, [A]), qL.useEffect(() => {
        d.current = G
    }, [G]), s7(() => {
        if (!$) {
            D(4);
            return
        }
        D(($1) => $1 + 1)
    }, 120), s7(() => {
        E(($1) => {
            let a1 = d.current - $1;
            if (a1 <= 0) return $1;
            let z0;
            if (a1 < 70) z0 = 1;
            else if (a1 < 200) z0 = Math.max(2, Math.ceil(a1 * 0.08));
            else z0 = 18;
            return Math.min($1 + z0, d.current)
        })
    }, 10);
    let e = R3(u) + 2,
        QA = M === "thinking" ? "thinking" : typeof M === "number" ? `thought for ${Math.max(1,Math.round(M/1000))}s` : null,
        TA = QA ? R3(QA) : 0,
        wA = SH(Q),
        zA = R3(wA),
        SA = "esc",
        _A = "interrupt",
        YA = R3(`${SA} to ${_A}`),
        RA = L3(Math.round(F / 4)),
        EA = `${G1.arrowDown} ${RA} tokens`,
        xA = R3(EA),
        DA = N && N.length > 0 ? "tasks" : "todos",
        mA = "ctrl+t",
        AA = `${z.showExpandedTodos?"hide":"show"} ${DA}`,
        WA = R3(`${mA} to ${AA}`),
        qA = R3(" · "),
        $A = M !== null,
        KA = I || Q > xM2,
        CA = I || Q > xM2,
        kA = N && N.length > 0 || W && W.length > 0,
        fA = L - e - 5,
        Q1 = $A && fA > TA,
        W1 = Q1 ? TA + qA : 0,
        MA = KA && fA > W1 + zA,
        tA = W1 + (MA ? zA + qA : 0),
        m1 = fA > tA + YA,
        _1 = tA + (m1 ? YA + qA : 0),
        H0 = CA && fA > _1 + xA,
        AQ = _1 + (H0 ? xA + qA : 0),
        l0 = kA && fA > AQ + WA,
        XQ = [...m1 ? [D2.createElement(C, {
            dimColor: !0,
            key: "esc"
        }, D2.createElement(M0, {
            shortcut: SA,
            action: _A,
            bold: !0
        }))] : [], ...X ? [D2.createElement(C, {
            dimColor: !0,
            key: "suffix"
        }, X)] : [], ...l0 ? [D2.createElement(C, {
            dimColor: !0,
            key: "todo"
        }, D2.createElement(M0, {
            shortcut: mA,
            action: AA,
            bold: !0
        }))] : [], ...MA ? [D2.createElement(C, {
            dimColor: !0,
            key: "elapsedTime"
        }, wA)] : [], ...H0 ? [D2.createElement(T, {
            flexDirection: "row",
            key: "tokens"
        }, D2.createElement(kP5, {
            mode: A,
            key: "spinnerMode"
        }), D2.createElement(C, {
            dimColor: !0
        }, RA, " tokens"))] : [], ...Q1 && QA ? [D2.createElement(C, {
            dimColor: !0,
            key: "thinking"
        }, QA)] : []];
    if ($ === !1) XQ.push(D2.createElement(T, {
        key: "offline"
    }, D2.createElement(C, {
        color: "error",
        bold: !0
    }, "offline")));
    let k1 = Z ?? ($ === !1 ? "inactive" : "claude"),
        MQ = Y ?? "claudeShimmer",
        F1 = XQ.length > 0 ? D2.createElement(D2.Fragment, null, D2.createElement(C, {
            dimColor: !0
        }, "("), D2.createElement(uB, null, XQ), D2.createElement(C, {
            dimColor: !0
        }, ")")) : null;
    return D2.createElement(T, {
        flexDirection: "column",
        width: "100%",
        alignItems: "flex-start"
    }, D2.createElement(T, {
        flexDirection: "row",
        flexWrap: "wrap",
        marginTop: 1,
        width: "100%"
    }, D2.createElement(dxA, {
        frame: H,
        messageColor: k1,
        stalledIntensity: s,
        isConnected: $
    }), D2.createElement(kV0, {
        message: u,
        mode: A,
        isConnected: $,
        messageColor: k1,
        glimmerIndex: c,
        flashOpacity: v,
        shimmerColor: MQ,
        stalledIntensity: s
    }), F1), z.showExpandedTodos && N && N.length > 0 ? D2.createElement(T, {
        width: "100%",
        flexDirection: "column"
    }, D2.createElement(k0, null, D2.createElement(gY1, {
        tasks: N
    }))) : z.showExpandedTodos && W && W.length > 0 ? D2.createElement(T, {
        width: "100%",
        flexDirection: "column"
    }, D2.createElement(k0, null, D2.createElement(Kr, {
        todos: W
    }))) : b || B ? D2.createElement(T, {
        width: "100%"
    }, D2.createElement(k0, null, D2.createElement(C, {
        dimColor: !0
    }, b ? `Next: ${b.content}` : `Tip: ${B}`))) : null)
}


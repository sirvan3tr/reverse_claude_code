function gY1({
    tasks: A,
    isStandalone: Q = !1
}) {
    let [B] = LQ(), {
        teamContext: G
    } = B;
    if (A.length === 0) return null;
    let Z = {},
        Y = [...A].sort((V, H) => parseInt(V.id, 10) - parseInt(H.id, 10)),
        J = A.filter((V) => V.status === "open"),
        X = J.length,
        I = A.length - X,
        W = new Set(J.map((V) => V.id)),
        K = OZ.createElement(OZ.Fragment, null, Y.map((V) => OZ.createElement(jP5, {
            key: V.id,
            task: V,
            ownerColor: V.owner ? Z[V.owner] : void 0,
            openBlockers: V.blockedBy.filter((H) => W.has(H))
        })));
    if (Q) return OZ.createElement(T, {
        flexDirection: "column",
        marginTop: 1,
        marginLeft: 2
    }, OZ.createElement(C, {
        bold: !0,
        dimColor: !0
    }, "Tasks (", I, " done, ", X, " open)"), K);
    return OZ.createElement(T, {
        flexDirection: "column"
    }, K)
}


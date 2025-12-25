function Es2() {
    let {
        columns: A
    } = KB(), [Q] = LQ(), {
        version: B,
        cwd: G,
        modelDisplayName: Z,
        billingType: Y,
        agentName: J
    } = PK1(), X = Q.agent ?? J, I = vK1();
    Fs2.useEffect(() => {
        if (I) kK1()
    }, [I]);
    let W = Math.max(A - 15, 20),
        V = r5(B, Math.max(W - "Claude Code v".length, 6)),
        {
            shouldSplit: H,
            truncatedModel: D,
            truncatedBilling: F
        } = or2(Z, Y, W),
        E = " · ",
        z = X ? W - X.length - E.length : W,
        $ = OkA(G, Math.max(z, 10));
    return $B.createElement(T, {
        flexDirection: "row",
        gap: 2,
        alignItems: "center"
    }, $B.createElement(M17, null), $B.createElement(T, {
        flexDirection: "column"
    }, $B.createElement(C, null, $B.createElement(C, {
        bold: !0
    }, "Claude Code"), " ", $B.createElement(C, {
        dimColor: !0
    }, "v", V)), H ? $B.createElement($B.Fragment, null, $B.createElement(C, {
        dimColor: !0
    }, D), $B.createElement(C, {
        dimColor: !0
    }, F)) : $B.createElement(C, {
        dimColor: !0
    }, D, " · ", F), $B.createElement(C, {
        dimColor: !0
    }, X ? `${X} · ${$}` : $), I && $B.createElement(Ds2, null)))
}

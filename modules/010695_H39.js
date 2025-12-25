function H39({
    title: A,
    limit: Q,
    maxWidth: B,
    showTimeInReset: G = !0,
    extraSubtext: Z
}) {
    let {
        utilization: Y,
        resets_at: J
    } = Q;
    if (Y === null) return null;
    let X = `${Math.floor(Y)}% used`,
        I;
    if (J) I = `Resets ${ulQ(J,!0,G)}`;
    if (Z)
        if (I) I = `${Z} · ${I}`;
        else I = Z;
    let W = 50;
    if (B >= W + 12) return lB.createElement(T, {
        flexDirection: "column"
    }, lB.createElement(C, {
        bold: !0
    }, A), lB.createElement(T, {
        flexDirection: "row",
        gap: 1
    }, lB.createElement(NbA, {
        ratio: Y / 100,
        width: W,
        fillColor: "rate_limit_fill",
        emptyColor: "rate_limit_empty"
    }), lB.createElement(C, null, X)), I && lB.createElement(C, {
        dimColor: !0
    }, I));
    else return lB.createElement(T, {
        flexDirection: "column"
    }, lB.createElement(C, null, lB.createElement(C, {
        bold: !0
    }, A), I && lB.createElement(lB.Fragment, null, lB.createElement(C, null, " "), lB.createElement(C, {
        dimColor: !0
    }, "· ", I))), lB.createElement(NbA, {
        ratio: Y / 100,
        width: B,
        fillColor: "rate_limit_fill",
        emptyColor: "rate_limit_empty"
    }), lB.createElement(C, null, X))
}


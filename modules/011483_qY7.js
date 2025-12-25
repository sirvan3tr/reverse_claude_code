function qY7({
    stats: A
}) {
    let [Q, B] = MB.useState(0), G = 4, Z = Object.entries(A.modelUsage).sort(([, E], [, z]) => z.inputTokens + z.outputTokens - (E.inputTokens + E.outputTokens));
    if (x1((E, z) => {
            if (z.downArrow && Q < Z.length - 4) B(($) => Math.min($ + 2, Z.length - 4));
            if (z.upArrow && Q > 0) B(($) => Math.max($ - 2, 0))
        }), Z.length === 0) return MB.default.createElement(T, null, MB.default.createElement(C, {
        color: "subtle"
    }, "No model usage data available"));
    let Y = Z.reduce((E, [, z]) => E + z.inputTokens + z.outputTokens, 0),
        J = process.stdout.columns || 80,
        X = $W9(A.dailyModelTokens, Z.map(([E]) => E), J),
        I = Z.slice(Q, Q + 4),
        W = Math.ceil(I.length / 2),
        K = I.slice(0, W),
        V = I.slice(W),
        H = Q > 0,
        D = Q < Z.length - 4,
        F = Z.length > 4;
    return MB.default.createElement(T, {
        flexDirection: "column",
        marginTop: 1
    }, X && MB.default.createElement(T, {
        flexDirection: "column",
        marginBottom: 2
    }, MB.default.createElement(C, {
        bold: !0
    }, "Tokens per Day"), MB.default.createElement(_3, null, X.chart), MB.default.createElement(C, {
        color: "subtle"
    }, X.xAxisLabels), MB.default.createElement(T, null, X.legend.map((E, z) => MB.default.createElement(C, {
        key: E.model
    }, z > 0 ? " · " : "", MB.default.createElement(_3, null, E.coloredBullet), " ", E.model)))), MB.default.createElement(C, {
        bold: !0
    }, "All models"), MB.default.createElement(T, {
        flexDirection: "row",
        gap: 4,
        marginTop: 1
    }, MB.default.createElement(T, {
        flexDirection: "column",
        width: 36
    }, K.map(([E, z]) => MB.default.createElement(FW9, {
        key: E,
        model: E,
        usage: z,
        totalTokens: Y
    }))), MB.default.createElement(T, {
        flexDirection: "column",
        width: 36
    }, V.map(([E, z]) => MB.default.createElement(FW9, {
        key: E,
        model: E,
        usage: z,
        totalTokens: Y
    })))), F && MB.default.createElement(T, {
        marginTop: 1
    }, MB.default.createElement(C, {
        color: "subtle"
    }, H ? G1.arrowUp : " ", " ", D ? G1.arrowDown : " ", " ", Q + 1, "-", Math.min(Q + 4, Z.length), " of", " ", Z.length, " models (↑↓ to scroll)")))
}


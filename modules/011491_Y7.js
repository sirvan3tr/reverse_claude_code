function _Y7(A) {
    let Q = [],
        B = Object.entries(A.modelUsage).sort(([, X], [, I]) => I.inputTokens + I.outputTokens - (X.inputTokens + X.outputTokens));
    if (B.length === 0) return Q.push(V1.gray("No model usage data available")), Q;
    let G = B[0],
        Z = B.reduce((X, [, I]) => X + I.inputTokens + I.outputTokens, 0),
        Y = $W9(A.dailyModelTokens, B.map(([X]) => X), 80);
    if (Y) {
        Q.push(V1.bold("Tokens per Day")), Q.push(Y.chart), Q.push(V1.gray(Y.xAxisLabels));
        let X = Y.legend.map((I) => `${I.coloredBullet} ${I.model}`).join(" · ");
        Q.push(X), Q.push("")
    }
    Q.push(`${G1.star} Favorite: ${V1.magenta.bold(wC(G?.[0]||""))} · ${G1.circle} Total: ${V1.magenta(L3(Z))} tokens`), Q.push("");
    let J = B.slice(0, 3);
    for (let [X, I] of J) {
        let K = ((I.inputTokens + I.outputTokens) / Z * 100).toFixed(1);
        Q.push(`${G1.bullet} ${V1.bold(wC(X))} ${V1.gray(`(${K}%)`)}`), Q.push(V1.dim(`  In: ${L3(I.inputTokens)} · Out: ${L3(I.outputTokens)}`))
    }
    return Q
}

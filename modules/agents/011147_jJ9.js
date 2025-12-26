async function jJ9(A, Q, B, G, Z, Y) {
    if (A.source === "built-in") throw Error("Cannot update built-in agents");
    let J = jA(),
        X = dH1(A),
        I = OJ9(A.agentType, Q, B, G, Z, Y);
    J.writeFileSync(X, I, {
        encoding: "utf-8",
        flush: !0
    })
}

async function DO0(A, Q, B, G, Z, Y = !0, J, X) {
    if (A === "built-in") throw Error("Cannot save built-in agents");
    CG7(A);
    let I = HO0({
            source: A,
            agentType: Q
        }),
        W = jA();
    if (Y && W.existsSync(I)) throw Error(`Agent file already exists: ${I}`);
    let K = OJ9(Q, B, G, Z, J, X);
    W.writeFileSync(I, K, {
        encoding: "utf-8",
        flush: !0
    })
}

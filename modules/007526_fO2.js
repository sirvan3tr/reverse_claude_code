function fO2(A, Q) {
    if (!aP() || !QP5()) return;
    let B = iVA.getStore();
    if (!B) return;
    let G = {};
    for (let [Z, Y] of Object.entries(Q))
        if (typeof Y === "string") {
            let {
                content: J,
                truncated: X
            } = Qd(Y);
            if (G[Z] = J, X) G[`${Z}_truncated`] = !0, G[`${Z}_original_length`] = Y.length
        } else G[Z] = Y;
    B.addEvent(A, G)
}


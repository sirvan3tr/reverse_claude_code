async function VD(A, Q = {}) {
    let B = hT0();
    if (!B) return;
    let G = {
        ...cVA(),
        "event.name": A,
        "event.timestamp": new Date().toISOString()
    };
    for (let [Z, Y] of Object.entries(Q))
        if (Y !== void 0) G[Z] = Y;
    B.emit({
        body: `claude_code.${A}`,
        attributes: G
    })
}

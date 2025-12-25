async function bg1(A, Q) {
    if (YW()) return;
    try {
        let [B, G] = await Promise.all([Ig(), Wi({
            model: Q.model
        })]);
        if (!B) return;
        let Z = JiQ(G, Q),
            Y = {
                eventName: A,
                metadata: Z
            };
        B.logEvent(Y), await B.flush()
    } catch (B) {}
}


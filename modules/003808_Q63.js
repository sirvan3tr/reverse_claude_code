async function Q63(A) {
    if (ei) return ei;
    if (!iA1()) return;
    let Q = zQ(),
        B = wn1(Q);
    return ei = (async () => {
        try {
            await pJ.initialize(B, A), qn1 = TC.subscribe(() => {
                let G = zQ(),
                    Z = wn1(G);
                pJ.updateConfig(Z), k("Sandbox configuration updated from settings change")
            })
        } catch (G) {
            ei = void 0, k(`Failed to initialize sandbox: ${G instanceof Error?G.message:String(G)}`)
        }
    })(), ei
}


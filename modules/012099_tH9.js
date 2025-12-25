async function tH9(A) {
    if (q9()) return;
    let Q = hW7(t1()),
        B = gW7(Q);
    for (let G of B) try {
        if (dW7(G)) break;
        if (!J$(yW7(G, ".jsonl"))) continue;
        let {
            messages: J,
            summaries: X
        } = await Jm(G), I = mW7(J);
        for (let W of I) {
            if (X.has(W.uuid)) continue;
            let K = uW7(W, J);
            if (K.length === 0) continue;
            try {
                let V = await fW7(K, A);
                if (V) await H12(W.uuid, V)
            } catch (V) {
                t(V instanceof Error ? V : Error(String(V)))
            }
        }
    } catch (Z) {
        t(Z instanceof Error ? Z : Error(String(Z)))
    }
}

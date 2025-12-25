async function TJ1(A, Q, B) {
    if (!await jJ1()) return null;
    await rj2();
    let G = nj2(),
        Z = sj2();
    if (!Z) return null;
    if (await KT2(Z)) return n("tengu_sm_compact_empty_template", {}), null;
    try {
        let Y;
        if (G) {
            let W = A.findIndex((K) => K.uuid === G);
            if (W === -1) Y = [], n("tengu_sm_compact_summarized_id_not_found", {});
            else Y = A.slice(W + 1)
        } else Y = [], n("tengu_sm_compact_resumed_session", {});
        let J = jy5(A, Z, Y, Q),
            X = [J.boundaryMarker, ...J.summaryMessages, ...J.attachments, ...J.hookResults, ...Y],
            I = yH0(X);
        if (B !== void 0 && I >= B) return n("tengu_sm_compact_threshold_exceeded", {
            postCompactTokenCount: I,
            autoCompactThreshold: B
        }), null;
        return {
            ...J,
            postCompactTokenCount: I
        }
    } catch {
        return null
    }
}

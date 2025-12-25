function xxA() {
    if (!aP()) return;
    let A = lVA.getStore();
    if (!A) return;
    let Q = CL(A),
        B = vV.get(Q);
    if (!B) return;
    if (B.ended) return;
    let G = Date.now() - B.startTime;
    B.span.setAttributes({
        "interaction.duration_ms": G
    }), B.span.end(), B.ended = !0, vV.delete(Q), lVA.exit(() => {})
}


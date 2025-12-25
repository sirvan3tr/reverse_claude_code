function YV0(A, Q) {
    if (!aP()) return;
    let B;
    for (let [, J] of Array.from(vV.entries()).reverse())
        if (J.attributes["span.type"] === "tool.blocked_on_user") {
            B = J;
            break
        } if (!B) return;
    let Z = {
        duration_ms: Date.now() - B.startTime
    };
    if (A) Z.decision = A;
    if (Q) Z.source = Q;
    B.span.setAttributes(Z), B.span.end();
    let Y = CL(B.span);
    vV.delete(Y)
}


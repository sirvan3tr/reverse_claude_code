function JV0(A) {
    if (!aP()) return;
    let Q;
    for (let [, Y] of Array.from(vV.entries()).reverse())
        if (Y.attributes["span.type"] === "tool.execution") {
            Q = Y;
            break
        } if (!Q) return;
    let G = {
        duration_ms: Date.now() - Q.startTime
    };
    if (A) {
        if (A.success !== void 0) G.success = A.success;
        if (A.error !== void 0) G.error = A.error
    }
    Q.span.setAttributes(G), Q.span.end();
    let Z = CL(Q.span);
    vV.delete(Z)
}


function xY1(A) {
    if (!aP()) return;
    let Q;
    for (let [, Y] of Array.from(vV.entries()).reverse())
        if (Y.attributes["span.type"] === "tool") {
            Q = Y;
            break
        } if (!Q) return;
    let G = {
        duration_ms: Date.now() - Q.startTime
    };
    if (A) {
        let Y = Q.attributes.tool_name || "unknown";
        TO2(G, Y, A)
    }
    Q.span.setAttributes(G), Q.span.end();
    let Z = CL(Q.span);
    vV.delete(Z), iVA.exit(() => {})
}


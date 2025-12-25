function CQ2(A, Q, B = !1) {
    let G = [];
    if (A.trim()) G.push(A.trim());
    if (Q.trim())
        if (B) G.push(`[stderr: ${Q.trim()}]`);
        else G.push(`[stderr]
${Q.trim()}`);
    return G.join(B ? " " : `
`)
}


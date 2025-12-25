function VbA(A, Q) {
    if (!A) return k("formatUri called with undefined URI - indicates malformed LSP server response", {
        level: "warn"
    }), "<unknown location>";
    let B = A.replace(/^file:\/\//, "");
    try {
        B = decodeURIComponent(B)
    } catch (G) {
        let Z = G instanceof Error ? G.message : String(G);
        k(`Failed to decode LSP URI '${A}': ${Z}. Using un-decoded path: ${B}`, {
            level: "warn"
        })
    }
    if (Q) {
        let G = G27(Q, B);
        if (G.length < B.length && !G.startsWith("../../")) return G
    }
    return B
}


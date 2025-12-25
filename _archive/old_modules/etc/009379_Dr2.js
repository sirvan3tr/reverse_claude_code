function Dr2(A, Q, B) {
    let G = [];
    if (A > 0) {
        let Y = B ? "Searching for" : "Searched for";
        G.push(`${Y} ${A} ${A===1?"pattern":"patterns"}`)
    }
    if (Q > 0) {
        let Y = B ? G.length === 0 ? "Reading" : "reading" : G.length === 0 ? "Read" : "read";
        G.push(`${Y} ${Q} ${Q===1?"file":"files"}`)
    }
    let Z = G.join(", ");
    return B ? `${Z}…` : Z
}

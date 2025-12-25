function mx5(A) {
    let Q = /(^|\s)@([^\s]+:[^\s]+)\b/g,
        B = A.match(Q) || [];
    return [...new Set(B.map((G) => G.slice(G.indexOf("@") + 1)))]
}


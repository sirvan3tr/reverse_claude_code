function S17(A) {
    if (!A) return "";
    let Q = A.split(`
`);
    for (let B = Q.length - 1; B >= 0; B--) {
        let G = Q[B]?.trim();
        if (G) return G
    }
    return ""
}

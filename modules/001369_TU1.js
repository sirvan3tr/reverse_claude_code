function TU1(A) {
    let Q = 2166136261,
        B = A.length;
    for (let G = 0; G < B; G++) Q ^= A.charCodeAt(G), Q += (Q << 1) + (Q << 4) + (Q << 7) + (Q << 8) + (Q << 24);
    return Q >>> 0
}


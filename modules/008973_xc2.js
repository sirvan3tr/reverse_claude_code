function xc2(A) {
    if (A.length === 0) return "";
    let Q = A.map((G) => G.displayText),
        B = Q[0];
    for (let G = 1; G < Q.length; G++) {
        let Z = Q[G];
        if (B = jr5(B, Z), B === "") return ""
    }
    return B
}


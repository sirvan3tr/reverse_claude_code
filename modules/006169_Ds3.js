function Ds3(A) {
    let Q = A,
        B = "",
        G = 0,
        Z = 10;
    while (Q !== B && G < Z) B = Q, Q = Q.normalize("NFKC"), Q = Q.replace(/[\p{Cf}\p{Co}\p{Cn}]/gu, ""), Q = Q.replace(/[\u200B-\u200F]/g, "").replace(/[\u202A-\u202E]/g, "").replace(/[\u2066-\u2069]/g, "").replace(/[\uFEFF]/g, "").replace(/[\uE000-\uF8FF]/g, ""), G++;
    if (G >= Z) throw Error(`Unicode sanitization reached maximum iterations (${Z}) for input: ${A.slice(0,100)}`);
    return Q
}


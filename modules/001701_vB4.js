function vB4(A, Q) {
    let B = 0,
        G = 0,
        Z = Q.tabSize || 4;
    while (B < A.length) {
        let Y = A.charAt(B);
        if (Y === iq[1]) G++;
        else if (Y === "\t") G += Z;
        else break;
        B++
    }
    return Math.floor(G / Z)
}


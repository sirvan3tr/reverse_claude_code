function YSA(A, Q, B) {
    let G = A.length;
    if (G === 0) return "";
    let Z = 0;
    while (Z < G)
        if (A.charAt(G - Z - 1) === Q) Z++;
        else break;
    return A.slice(0, G - Z)
}


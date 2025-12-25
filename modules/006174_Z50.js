function Z50(A) {
    if (!A) return 0;
    if (typeof A === "string") return iG(A);
    return A.reduce((Q, B) => {
        if (cA2(B)) return Q + iG(B.text);
        else if (lA2(B)) return Q + pA2;
        return Q
    }, 0)
}


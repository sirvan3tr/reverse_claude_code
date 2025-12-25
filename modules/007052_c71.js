function c71(A) {
    for (let B = A.length - 1; B >= 0; B--) {
        let G = A[B];
        if (G?.type === "assistant") {
            let Z = jo(G);
            if (Z) return GSA(Z) > 200000;
            return !1
        }
    }
    return !1
}


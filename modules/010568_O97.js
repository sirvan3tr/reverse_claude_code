function O97(A) {
    let Q = !1,
        B = !1,
        G = !1;
    for (let Z = 0; Z < A.length; Z++) {
        let Y = A[Z];
        if (G) {
            G = !1;
            continue
        }
        if (Y === "\\") {
            G = !0;
            continue
        }
        if (Y === "'" && !B) {
            Q = !Q;
            continue
        }
        if (Y === '"' && !Q) {
            B = !B;
            continue
        }
        if (Q || B) continue;
        if (Y && /[?*[\]]/.test(Y)) return !0
    }
    return !1
}


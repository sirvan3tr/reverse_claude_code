function R3(A) {
    if (typeof A !== "string" || A.length === 0) return 0;
    let Q = !0;
    for (let G = 0; G < A.length; G++) {
        let Z = A.charCodeAt(G);
        if (Z >= 127 || Z === 27) {
            Q = !1;
            break
        }
    }
    if (Q) {
        let G = 0;
        for (let Z = 0; Z < A.length; Z++)
            if (A.charCodeAt(Z) > 31) G++;
        return G
    }
    if (A.includes("\x1B")) {
        if (A = wX(A), A.length === 0) return 0
    }
    if (!xo8(A)) {
        let G = 0;
        for (let Z of A) {
            let Y = Z.codePointAt(0);
            if (!NJB(Y)) G += wNA(Y, {
                ambiguousAsWide: !1
            })
        }
        return G
    }
    let B = 0;
    for (let {
            segment: G
        }
        of So8.segment(A)) {
        if (qJB.lastIndex = 0, qJB.test(G)) {
            B += yo8(G);
            continue
        }
        for (let Z of G) {
            let Y = Z.codePointAt(0);
            if (!NJB(Y)) B += wNA(Y, {
                ambiguousAsWide: !1
            })
        }
    }
    return B
}


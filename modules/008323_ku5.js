function ku5(A, Q = !1) {
    let B = "",
        G = "",
        Z = !1,
        Y = !1,
        J = !1;
    for (let X = 0; X < A.length; X++) {
        let I = A[X];
        if (J) {
            if (J = !1, !Z) B += I;
            if (!Z && !Y) G += I;
            continue
        }
        if (I === "\\") {
            if (J = !0, !Z) B += I;
            if (!Z && !Y) G += I;
            continue
        }
        if (I === "'" && !Y) {
            Z = !Z;
            continue
        }
        if (I === '"' && !Z) {
            if (Y = !Y, !Q) continue
        }
        if (!Z) B += I;
        if (!Z && !Y) G += I
    }
    return {
        withDoubleQuotes: B,
        fullyUnquoted: G
    }
}


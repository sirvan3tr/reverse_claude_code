function BJ7(A, Q) {
    let B = A.lastIndexOf(`
`, Q - 1) + 1,
        G = !1,
        Z = !1;
    for (let Y = B; Y < Q; Y++) {
        let J = A[Y],
            X = 0;
        for (let I = Y - 1; I >= B && A[I] === "\\"; I--) X++;
        if (X % 2 === 1) continue;
        if (J === "'" && !Z) G = !G;
        else if (J === '"' && !G) Z = !Z;
        else if (J === "#" && !G && !Z) return !0
    }
    return !1
}


function QJ7(A, Q) {
    let B = !1,
        G = !1;
    for (let Z = 0; Z < Q; Z++) {
        let Y = A[Z],
            J = 0;
        for (let X = Z - 1; X >= 0 && A[X] === "\\"; X--) J++;
        if (J % 2 === 1) continue;
        if (Y === "'" && !G) B = !B;
        else if (Y === '"' && !B) G = !G
    }
    return B || G
}


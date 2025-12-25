function d41(A, Q) {
    let B = {
        ...A
    };
    for (let G in Q) {
        let Z = G,
            Y = Q[Z];
        if (Y === void 0) continue;
        let J = B[Z];
        if (JlB(J) && JlB(Y)) B[Z] = {
            ...J,
            ...Y
        };
        else B[Z] = Y
    }
    return B
}

function lr2(A, Q, B) {
    if (Q === "horizontal") {
        let Z = B,
            Y = iU0 + _K1 + RK1 + Z,
            J = A - Y,
            X = Math.max(30, J),
            I = Math.min(Z + X + RK1 + _K1, A - iU0);
        if (I < Z + X + RK1 + _K1) X = I - Z - RK1 - _K1;
        return {
            leftWidth: Z,
            rightWidth: X,
            totalWidth: I
        }
    }
    let G = Math.min(A - iU0, pr2 + 20);
    return {
        leftWidth: G,
        rightWidth: G,
        totalWidth: G
    }
}


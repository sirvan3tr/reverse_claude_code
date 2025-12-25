function xk2(A, Q) {
    for (let B of A)
        if (B.startsWith("-") && !B.startsWith("--") && B.length > 2)
            for (let G = 1; G < B.length; G++) {
                let Z = "-" + B[G];
                if (!Q.includes(Z)) return !1
            } else if (!Q.includes(B)) return !1;
    return !0
}


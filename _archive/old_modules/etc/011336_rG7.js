function rG7(A) {
    let B = [...A].reverse().find((I) => I.type === "assistant")?.uuid;
    if (B && B !== eX9) {
        let I = gK(A);
        if (I > 0) AT2(I);
        let W = FY2(A);
        if (W > 0) QT2(W);
        eX9 = B
    }
    if (!GT2()) {
        if (!YT2()) return !1;
        ZT2()
    }
    let G = JT2(),
        Y = oG7(A, tX9) >= XT2(),
        J = EbA(A);
    if (G && Y || G && !J) {
        let I = A[A.length - 1];
        if (I?.uuid) tX9 = I.uuid;
        return !0
    }
    return !1
}

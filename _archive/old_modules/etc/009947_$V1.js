function $V1(A, Q) {
    let B = vI(A, Q?.in),
        G = B.getFullYear(),
        Z = Cs(),
        Y = Q?.firstWeekContainsDate ?? Q?.locale?.options?.firstWeekContainsDate ?? Z.firstWeekContainsDate ?? Z.locale?.options?.firstWeekContainsDate ?? 1,
        J = Hq(Q?.in || A, 0);
    J.setFullYear(G + 1, 0, Y), J.setHours(0, 0, 0, 0);
    let X = hd(J, Q),
        I = Hq(Q?.in || A, 0);
    I.setFullYear(G, 0, Y), I.setHours(0, 0, 0, 0);
    let W = hd(I, Q);
    if (+B >= +X) return G + 1;
    else if (+B >= +W) return G;
    else return G - 1
}

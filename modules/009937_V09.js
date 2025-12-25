function V09(A, Q) {
    let B = Cs(),
        G = Q?.firstWeekContainsDate ?? Q?.locale?.options?.firstWeekContainsDate ?? B.firstWeekContainsDate ?? B.locale?.options?.firstWeekContainsDate ?? 1,
        Z = $V1(A, Q),
        Y = Hq(Q?.in || A, 0);
    return Y.setFullYear(Z, 0, G), Y.setHours(0, 0, 0, 0), hd(Y, Q)
}

function dL0(A, Q, B) {
    let {
        isGroupHeader: G = !1,
        isChild: Z = !1,
        forkCount: Y = 0
    } = B || {}, J = G && Y > 0 ? D77 : Z ? F77 : 0, X = G && Y > 0 ? ` (+${Y} other ${Y===1?"session":"sessions"})` : "", I = A.isSidechain ? " (sidechain)" : "", W = Q - J - I.length - X.length;
    return `${cZ9(Qc(A),W)}${I}${X}`
}


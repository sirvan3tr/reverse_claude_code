function qY(A, Q = {}) {
    if (typeof A !== "string" || A.length === 0) return 0;
    let {
        ambiguousIsNarrow: B = !0,
        countAnsiEscapeCodes: G = !1
    } = Q;
    if (!G) A = wX(A);
    if (A.length === 0) return 0;
    let Z = 0,
        Y = {
            ambiguousAsWide: !B
        };
    for (let {
            segment: J
        }
        of ko8.segment(A)) {
        let X = J.codePointAt(0);
        if (X <= 31 || X >= 127 && X <= 159) continue;
        if (X >= 8203 && X <= 8207 || X === 65279) continue;
        if (X >= 768 && X <= 879 || X >= 6832 && X <= 6911 || X >= 7616 && X <= 7679 || X >= 8400 && X <= 8447 || X >= 65056 && X <= 65071) continue;
        if (X >= 55296 && X <= 57343) continue;
        if (X >= 65024 && X <= 65039) continue;
        if (bo8.test(J)) continue;
        if (jJB.default().test(J)) {
            Z += 2;
            continue
        }
        Z += wNA(X, Y)
    }
    return Z
}

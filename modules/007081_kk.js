function kk(A, Q) {
    if (Q) {
        if (w$.escapeTest.test(A)) return A.replace(w$.escapeReplace, qY2)
    } else if (w$.escapeTestNoEncode.test(A)) return A.replace(w$.escapeReplaceNoEncode, qY2);
    return A
}


function dDB(A) {
    let Q = jA();
    if (!Q.existsSync(A)) return !0;
    return Q.isDirEmptySync(A)
}


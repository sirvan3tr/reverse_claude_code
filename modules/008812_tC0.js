function tC0(A) {
    let Q = _b(),
        B = jA();
    [Q.versions, Q.staging, Q.locks].forEach((J) => {
        if (!B.existsSync(J)) B.mkdirSync(J)
    });
    let Z = Mb(Q.executable);
    if (!B.existsSync(Z)) B.mkdirSync(Z);
    let Y = _W(Q.versions, A);
    if (!B.existsSync(Y)) B.writeFileSync(Y, "", {
        flush: !0,
        encoding: "utf8"
    });
    return {
        stagingPath: _W(Q.staging, A),
        installPath: Y
    }
}

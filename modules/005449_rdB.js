function rdB(A) {
    if (!_91.test(A)) return !1;
    let Q = A.replace(/[-_]/g, (G) => G === "-" ? "+" : "/"),
        B = Q.padEnd(Math.ceil(Q.length / 4) * 4, "=");
    return gB0(B)
}


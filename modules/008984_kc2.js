function kc2(A, Q = !0) {
    if (N$0(A) || Sr5(A)) {
        let G = `'${A.replace(/'/g,`'"'"'`)}'`;
        if (N$0(A)) return G;
        return Q ? `${G} < /dev/null` : G
    }
    if (Q) return t6([A, "<", "/dev/null"]);
    return t6([A])
}


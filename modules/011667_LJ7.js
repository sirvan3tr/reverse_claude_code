function LJ7(A, Q) {
    if (!Q || Q === "*") return !0;
    if (/^[a-zA-Z0-9_|]+$/.test(Q)) {
        if (Q.includes("|")) return Q.split("|").map((G) => G.trim()).includes(A);
        return A === Q
    }
    try {
        return new RegExp(Q).test(A)
    } catch {
        return k(`Invalid regex pattern in hook matcher: ${Q}`), !1
    }
}


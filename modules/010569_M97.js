function M97(A) {
    let Q = A.trim();
    if (Q.endsWith(" 2>&1")) Q = Q.slice(0, -5).trim();
    if (sV1(Q)) return !1;
    if (O97(Q)) return !1;
    if (w97(Q)) return !0;
    for (let B of L97)
        if (B.test(Q)) {
            if (Q.includes("git") && /\s-c[\s=]/.test(Q)) return !1;
            if (Q.includes("git") && /\s--exec-path[\s=]/.test(Q)) return !1;
            if (Q.includes("git") && /\s--config-env[\s=]/.test(Q)) return !1;
            return !0
        } return !1
}


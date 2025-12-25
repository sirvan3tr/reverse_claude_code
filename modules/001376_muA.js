function muA(A, Q) {
    if (!Q.length) return !1;
    let B = !1,
        G = !1;
    for (let Z = 0; Z < Q.length; Z++) {
        let Y = pe9(A, Q[Z].type, Q[Z].pattern);
        if (Q[Z].include === !1) {
            if (Y) return !1
        } else if (B = !0, Y) G = !0
    }
    return G || !B
}


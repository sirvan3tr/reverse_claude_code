var D09 = O(() => {
    gd = {
        y(A, Q) {
            let B = A.getFullYear(),
                G = B > 0 ? B : 1 - B;
            return ZG(Q === "yy" ? G % 100 : G, Q.length)
        },
        M(A, Q) {
            let B = A.getMonth();
            return Q === "M" ? String(B + 1) : ZG(B + 1, 2)
        },
        d(A, Q) {
            return ZG(A.getDate(), Q.length)
        },
        a(A, Q) {
            let B = A.getHours() / 12 >= 1 ? "pm" : "am";
            switch (Q) {
                case "a":
                case "aa":
                    return B.toUpperCase();
                case "aaa":
                    return B;
                case "aaaaa":
                    return B[0];
                case "aaaa":
                default:
                    return B === "am" ? "a.m." : "p.m."
            }
        },
        h(A, Q) {
            return ZG(A.getHours() % 12 || 12, Q.length)
        },
        H(A, Q) {
            return ZG(A.getHours(), Q.length)
        },
        m(A, Q) {
            return ZG(A.getMinutes(), Q.length)
        },
        s(A, Q) {
            return ZG(A.getSeconds(), Q.length)
        },
        S(A, Q) {
            let B = Q.length,
                G = A.getMilliseconds(),
                Z = Math.trunc(G * Math.pow(10, B - 3));
            return ZG(Z, Q.length)
        }
    }
});


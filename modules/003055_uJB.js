var uJB, no8 = (A, Q, B) => {
        let G = A + String(Q) + String(B),
            Z = uJB[G];
        if (Z) return Z;
        let Y = A;
        if (B === "wrap") Y = ZYA(A, Q, {
            trim: !1,
            hard: !0
        });
        else if (B === "wrap-trim") Y = ZYA(A, Q, {
            trim: !0,
            hard: !0
        });
        if (B.startsWith("truncate")) {
            let J = "end";
            if (B === "truncate-middle") J = "middle";
            if (B === "truncate-start") J = "start";
            Y = $c1(A, Q, {
                position: J
            })
        }
        return uJB[G] = Y, Y
    },
    Zv;

function FA4(A, Q, B, G) {
    switch (A) {
        case "$veq":
            return dq(Q) === dq(B);
        case "$vne":
            return dq(Q) !== dq(B);
        case "$vgt":
            return dq(Q) > dq(B);
        case "$vgte":
            return dq(Q) >= dq(B);
        case "$vlt":
            return dq(Q) < dq(B);
        case "$vlte":
            return dq(Q) <= dq(B);
        case "$eq":
            return Q === B;
        case "$ne":
            return Q !== B;
        case "$lt":
            return Q < B;
        case "$lte":
            return Q <= B;
        case "$gt":
            return Q > B;
        case "$gte":
            return Q >= B;
        case "$exists":
            return B ? Q != null : Q == null;
        case "$in":
            if (!Array.isArray(B)) return !1;
            return AmA(Q, B);
        case "$inGroup":
            return AmA(Q, G[B] || []);
        case "$notInGroup":
            return !AmA(Q, G[B] || []);
        case "$nin":
            if (!Array.isArray(B)) return !1;
            return !AmA(Q, B);
        case "$not":
            return !CzA(B, Q, G);
        case "$size":
            if (!Array.isArray(Q)) return !1;
            return CzA(B, Q.length, G);
        case "$elemMatch":
            return DA4(Q, B, G);
        case "$all":
            if (!Array.isArray(Q)) return !1;
            for (let Z = 0; Z < B.length; Z++) {
                let Y = !1;
                for (let J = 0; J < Q.length; J++)
                    if (CzA(B[Z], Q[J], G)) {
                        Y = !0;
                        break
                    } if (!Y) return !1
            }
            return !0;
        case "$regex":
            try {
                return VA4(B).test(Q)
            } catch (Z) {
                return !1
            }
        case "$type":
            return HA4(Q) === B;
        default:
            return console.error("Unknown operator: " + A), !1
    }
}


function Tc(A, Q, B) {
    B = B || {};
    for (let [G, Z] of Object.entries(Q)) switch (G) {
        case "$or":
            if (!IAQ(A, Z, B)) return !1;
            break;
        case "$nor":
            if (IAQ(A, Z, B)) return !1;
            break;
        case "$and":
            if (!EA4(A, Z, B)) return !1;
            break;
        case "$not":
            if (Tc(A, Z, B)) return !1;
            break;
        default:
            if (!CzA(Z, KA4(A, G), B)) return !1
    }
    return !0
}


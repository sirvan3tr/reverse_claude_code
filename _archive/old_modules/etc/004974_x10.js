var x10 = U(($hG, WhB) => {
    var oL3 = P10(),
        rL3 = S10(),
        sL3 = pRA(),
        tL3 = S21(),
        eL3 = P21(),
        AO3 = x21(),
        QO3 = (A, Q, B, G) => {
            switch (Q) {
                case "===":
                    if (typeof A === "object") A = A.version;
                    if (typeof B === "object") B = B.version;
                    return A === B;
                case "!==":
                    if (typeof A === "object") A = A.version;
                    if (typeof B === "object") B = B.version;
                    return A !== B;
                case "":
                case "=":
                case "==":
                    return oL3(A, B, G);
                case "!=":
                    return rL3(A, B, G);
                case ">":
                    return sL3(A, B, G);
                case ">=":
                    return tL3(A, B, G);
                case "<":
                    return eL3(A, B, G);
                case "<=":
                    return AO3(A, B, G);
                default:
                    throw TypeError(`Invalid operator: ${Q}`)
            }
        };
    WhB.exports = QO3
});

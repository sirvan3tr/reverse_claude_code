var ZHB = U((VKG, GHB) => {
    var tA3 = aVB(),
        eA3 = rVB(),
        A13 = tVB(),
        Q13 = Ai1(),
        B13 = AHB(),
        G13 = BHB(),
        Z13 = (A, Q, B, G) => {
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
                    return tA3(A, B, G);
                case "!=":
                    return eA3(A, B, G);
                case ">":
                    return A13(A, B, G);
                case ">=":
                    return Q13(A, B, G);
                case "<":
                    return B13(A, B, G);
                case "<=":
                    return G13(A, B, G);
                default:
                    throw TypeError(`Invalid operator: ${Q}`)
            }
        };
    GHB.exports = Z13
});

var um1 = U((w9G, PtQ) => {
    var aj8 = hm1(),
        oj8 = gm1(),
        rj8 = gqA(),
        sj8 = FsA(),
        tj8 = DsA(),
        ej8 = EsA(),
        AT8 = (A, Q, B, G) => {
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
                    return aj8(A, B, G);
                case "!=":
                    return oj8(A, B, G);
                case ">":
                    return rj8(A, B, G);
                case ">=":
                    return sj8(A, B, G);
                case "<":
                    return tj8(A, B, G);
                case "<=":
                    return ej8(A, B, G);
                default:
                    throw TypeError(`Invalid operator: ${Q}`)
            }
        };
    PtQ.exports = AT8
});

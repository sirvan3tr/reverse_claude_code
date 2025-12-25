var K63, LzB = (A) => {
        return K63.test(A)
    },
    _n1 = (A) => (_n1 = Array.isArray, _n1(A)),
    jn1, RzB = (A, Q) => {
        if (typeof Q !== "number" || !Number.isInteger(Q)) throw new U2(`${A} must be an integer`);
        if (Q < 0) throw new U2(`${A} must be a positive integer`);
        return Q
    },
    sA1 = (A) => {
        try {
            return JSON.parse(A)
        } catch (Q) {
            return
        }
    };

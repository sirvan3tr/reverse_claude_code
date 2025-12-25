function UB0(A, Q) {
    if (A === Q) return {
        valid: !0,
        data: A
    };
    if (A instanceof Date && Q instanceof Date && +A === +Q) return {
        valid: !0,
        data: A
    };
    if (KIA(A) && KIA(Q)) {
        let B = Object.keys(Q),
            G = Object.keys(A).filter((Y) => B.indexOf(Y) !== -1),
            Z = {
                ...A,
                ...Q
            };
        for (let Y of G) {
            let J = UB0(A[Y], Q[Y]);
            if (!J.valid) return {
                valid: !1,
                mergeErrorPath: [Y, ...J.mergeErrorPath]
            };
            Z[Y] = J.data
        }
        return {
            valid: !0,
            data: Z
        }
    }
    if (Array.isArray(A) && Array.isArray(Q)) {
        if (A.length !== Q.length) return {
            valid: !1,
            mergeErrorPath: []
        };
        let B = [];
        for (let G = 0; G < A.length; G++) {
            let Z = A[G],
                Y = Q[G],
                J = UB0(Z, Y);
            if (!J.valid) return {
                valid: !1,
                mergeErrorPath: [G, ...J.mergeErrorPath]
            };
            B.push(J.data)
        }
        return {
            valid: !0,
            data: B
        }
    }
    return {
        valid: !1,
        mergeErrorPath: []
    }
}


function Fn1(A, Q) {
    let B = qv(A),
        G = qv(Q);
    if (A === Q) return {
        valid: !0,
        data: A
    };
    else if (B === kB.object && G === kB.object) {
        let Z = i3.objectKeys(Q),
            Y = i3.objectKeys(A).filter((X) => Z.indexOf(X) !== -1),
            J = {
                ...A,
                ...Q
            };
        for (let X of Y) {
            let I = Fn1(A[X], Q[X]);
            if (!I.valid) return {
                valid: !1
            };
            J[X] = I.data
        }
        return {
            valid: !0,
            data: J
        }
    } else if (B === kB.array && G === kB.array) {
        if (A.length !== Q.length) return {
            valid: !1
        };
        let Z = [];
        for (let Y = 0; Y < A.length; Y++) {
            let J = A[Y],
                X = Q[Y],
                I = Fn1(J, X);
            if (!I.valid) return {
                valid: !1
            };
            Z.push(I.data)
        }
        return {
            valid: !0,
            data: Z
        }
    } else if (B === kB.date && G === kB.date && +A === +Q) return {
        valid: !0,
        data: A
    };
    else return {
        valid: !1
    }
}


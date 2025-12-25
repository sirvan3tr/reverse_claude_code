var N91 = (A) => (Q, B, G, Z) => {
        let Y = G ? Object.assign(G, {
                async: !1
            }) : {
                async: !1
            },
            J = Q._zod.run({
                value: B,
                issues: []
            }, Y);
        if (J instanceof Promise) throw new hu;
        if (J.issues.length) {
            let X = new(Z?.Err ?? A)(J.issues.map((I) => sN(I, Y, PK())));
            throw q91(X, Z?.callee), X
        }
        return J.value
    },
    T_A, L91 = (A) => async (Q, B, G, Z) => {
        let Y = G ? Object.assign(G, {
                async: !0
            }) : {
                async: !0
            },
            J = Q._zod.run({
                value: B,
                issues: []
            }, Y);
        if (J instanceof Promise) J = await J;
        if (J.issues.length) {
            let X = new(Z?.Err ?? A)(J.issues.map((I) => sN(I, Y, PK())));
            throw q91(X, Z?.callee), X
        }
        return J.value
    }, P_A, O91 = (A) => (Q, B, G) => {
        let Z = G ? {
                ...G,
                async: !1
            } : {
                async: !1
            },
            Y = Q._zod.run({
                value: B,
                issues: []
            }, Z);
        if (Y instanceof Promise) throw new hu;
        return Y.issues.length ? {
            success: !1,
            error: new(A ?? R_A)(Y.issues.map((J) => sN(J, Z, PK())))
        } : {
            success: !0,
            data: Y.value
        }
    }, HIA, M91 = (A) => async (Q, B, G) => {
        let Z = G ? Object.assign(G, {
                async: !0
            }) : {
                async: !0
            },
            Y = Q._zod.run({
                value: B,
                issues: []
            }, Z);
        if (Y instanceof Promise) Y = await Y;
        return Y.issues.length ? {
            success: !1,
            error: new A(Y.issues.map((J) => sN(J, Z, PK())))
        } : {
            success: !0,
            data: Y.value
        }
    }, S_A;

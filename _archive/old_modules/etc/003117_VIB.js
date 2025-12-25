var VIB, WIB = (A, Q) => {
        if (A === Q) return;
        if (!A) return Q;
        let B = {},
            G = !1;
        for (let Z of Object.keys(A))
            if (Q ? !Object.hasOwn(Q, Z) : !0) B[Z] = void 0, G = !0;
        if (Q) {
            for (let Z of Object.keys(Q))
                if (Q[Z] !== A[Z]) B[Z] = Q[Z], G = !0
        }
        return G ? B : void 0
    },
    HIB = (A) => {
        if ("childNodes" in A)
            for (let Q of A.childNodes) HIB(Q);
        A.yogaNode = void 0
    },
    KIB = (A) => {
        let Q = A.yogaNode;
        if (Q) Q.unsetMeasureFunc(), HIB(A), Q.freeRecursive()
    },
    ic1 = (A) => {
        let Q = A;
        while (Q.parentNode) Q = Q.parentNode;
        return Q
    },
    ac1 = (A) => {
        if (A.internal_static) return A;
        for (let Q of A.childNodes) {
            if (Q.nodeName === "#text") continue;
            let B = ac1(Q);
            if (B) return B
        }
        return
    },
    nc1, Mi;

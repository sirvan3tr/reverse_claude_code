var LS2 = U((wk5) => {
    wk5.all = function(A) {
        return Object.keys(A).filter((Q) => {
            return typeof A[Q] === "object"
        }).map((Q) => {
            return A[Q].name = Q, A[Q]
        })
    };
    wk5.filter = function(A, Q, B) {
        return A.filter((G) => {
            return !!NS2(G, Q, B)
        })
    };
    wk5.sort = function(A) {
        for (let Q of A) Q.order = Q.order || Number.MAX_SAFE_INTEGER;
        return A.sort((Q, B) => {
            return Q.order - B.order
        })
    };
    wk5.run = function(A, Q, B, G) {
        let Z, Y, J = 0;
        return new Promise((X, I) => {
            W();

            function W() {
                if (Z = A[J++], !Z) return I(Y);
                try {
                    let D = NS2(Z, Q, B, K, G);
                    if (D && typeof D.then === "function") D.then(V, H);
                    else if (D !== void 0) V(D);
                    else if (J === A.length) throw Error("No promise has been returned or callback has been called.")
                } catch (D) {
                    H(D)
                }
            }

            function K(D, F) {
                if (D) H(D);
                else V(F)
            }

            function V(D) {
                X({
                    plugin: Z,
                    result: D
                })
            }

            function H(D) {
                Y = {
                    plugin: Z,
                    error: D
                }, W()
            }
        })
    };

    function NS2(A, Q, B, G, Z) {
        let Y = A[Q];
        if (typeof Y === "function") return Y.apply(A, [B, G, Z]);
        if (!G) {
            if (Y instanceof RegExp) return Y.test(B.url);
            else if (typeof Y === "string") return Y === B.extension;
            else if (Array.isArray(Y)) return Y.indexOf(B.extension) !== -1
        }
        return Y
    }
});

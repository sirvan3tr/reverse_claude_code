var z2Q = U((gd7, E2Q) => {
    var b24 = nD();

    function f24(A) {
        let Q = ["mkdir", "realpath", "stat", "rmdir", "utimes"],
            B = {
                ...A
            };
        return Q.forEach((G) => {
            B[G] = (...Z) => {
                let Y = Z.pop(),
                    J;
                try {
                    J = A[`${G}Sync`](...Z)
                } catch (X) {
                    return Y(X)
                }
                Y(null, J)
            }
        }), B
    }

    function h24(A) {
        return (...Q) => new Promise((B, G) => {
            Q.push((Z, Y) => {
                if (Z) G(Z);
                else B(Y)
            }), A(...Q)
        })
    }

    function g24(A) {
        return (...Q) => {
            let B, G;
            if (Q.push((Z, Y) => {
                    B = Z, G = Y
                }), A(...Q), B) throw B;
            return G
        }
    }

    function u24(A) {
        if (A = {
                ...A
            }, A.fs = f24(A.fs || b24), typeof A.retries === "number" && A.retries > 0 || A.retries && typeof A.retries.retries === "number" && A.retries.retries > 0) throw Object.assign(Error("Cannot use retries with the sync api"), {
            code: "ESYNC"
        });
        return A
    }
    E2Q.exports = {
        toPromise: h24,
        toSync: g24,
        toSyncOptions: u24
    }
});

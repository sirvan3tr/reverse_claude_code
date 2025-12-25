var sB2 = U((Y8Z, rB2) => {
    var ia = LA("path"),
        tTA = nD(),
        s05 = pa().pathExists;

    function t05(A, Q, B) {
        if (ia.isAbsolute(A)) return tTA.lstat(A, (G) => {
            if (G) return G.message = G.message.replace("lstat", "ensureSymlink"), B(G);
            return B(null, {
                toCwd: A,
                toDst: A
            })
        });
        else {
            let G = ia.dirname(Q),
                Z = ia.join(G, A);
            return s05(Z, (Y, J) => {
                if (Y) return B(Y);
                if (J) return B(null, {
                    toCwd: Z,
                    toDst: A
                });
                else return tTA.lstat(A, (X) => {
                    if (X) return X.message = X.message.replace("lstat", "ensureSymlink"), B(X);
                    return B(null, {
                        toCwd: A,
                        toDst: ia.relative(G, A)
                    })
                })
            })
        }
    }

    function e05(A, Q) {
        let B;
        if (ia.isAbsolute(A)) {
            if (B = tTA.existsSync(A), !B) throw Error("absolute srcpath does not exist");
            return {
                toCwd: A,
                toDst: A
            }
        } else {
            let G = ia.dirname(Q),
                Z = ia.join(G, A);
            if (B = tTA.existsSync(Z), B) return {
                toCwd: Z,
                toDst: A
            };
            else {
                if (B = tTA.existsSync(A), !B) throw Error("relative srcpath does not exist");
                return {
                    toCwd: A,
                    toDst: ia.relative(G, A)
                }
            }
        }
    }
    rB2.exports = {
        symlinkPaths: t05,
        symlinkPathsSync: e05
    }
});

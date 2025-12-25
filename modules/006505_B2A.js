var B2A = U((r6Z, XB2) => {
    var kWA = Q2A(),
        sH = LA("path"),
        A05 = LA("util");

    function Q05(A, Q, B) {
        let G = B.dereference ? (Z) => kWA.stat(Z, {
            bigint: !0
        }) : (Z) => kWA.lstat(Z, {
            bigint: !0
        });
        return Promise.all([G(A), G(Q).catch((Z) => {
            if (Z.code === "ENOENT") return null;
            throw Z
        })]).then(([Z, Y]) => ({
            srcStat: Z,
            destStat: Y
        }))
    }

    function B05(A, Q, B) {
        let G, Z = B.dereference ? (J) => kWA.statSync(J, {
                bigint: !0
            }) : (J) => kWA.lstatSync(J, {
                bigint: !0
            }),
            Y = Z(A);
        try {
            G = Z(Q)
        } catch (J) {
            if (J.code === "ENOENT") return {
                srcStat: Y,
                destStat: null
            };
            throw J
        }
        return {
            srcStat: Y,
            destStat: G
        }
    }

    function G05(A, Q, B, G, Z) {
        A05.callbackify(Q05)(A, Q, G, (Y, J) => {
            if (Y) return Z(Y);
            let {
                srcStat: X,
                destStat: I
            } = J;
            if (I) {
                if (lTA(X, I)) {
                    let W = sH.basename(A),
                        K = sH.basename(Q);
                    if (B === "move" && W !== K && W.toLowerCase() === K.toLowerCase()) return Z(null, {
                        srcStat: X,
                        destStat: I,
                        isChangingCase: !0
                    });
                    return Z(Error("Source and destination must not be the same."))
                }
                if (X.isDirectory() && !I.isDirectory()) return Z(Error(`Cannot overwrite non-directory '${Q}' with directory '${A}'.`));
                if (!X.isDirectory() && I.isDirectory()) return Z(Error(`Cannot overwrite directory '${Q}' with non-directory '${A}'.`))
            }
            if (X.isDirectory() && q70(A, Q)) return Z(Error(h31(A, Q, B)));
            return Z(null, {
                srcStat: X,
                destStat: I
            })
        })
    }

    function Z05(A, Q, B, G) {
        let {
            srcStat: Z,
            destStat: Y
        } = B05(A, Q, G);
        if (Y) {
            if (lTA(Z, Y)) {
                let J = sH.basename(A),
                    X = sH.basename(Q);
                if (B === "move" && J !== X && J.toLowerCase() === X.toLowerCase()) return {
                    srcStat: Z,
                    destStat: Y,
                    isChangingCase: !0
                };
                throw Error("Source and destination must not be the same.")
            }
            if (Z.isDirectory() && !Y.isDirectory()) throw Error(`Cannot overwrite non-directory '${Q}' with directory '${A}'.`);
            if (!Z.isDirectory() && Y.isDirectory()) throw Error(`Cannot overwrite directory '${Q}' with non-directory '${A}'.`)
        }
        if (Z.isDirectory() && q70(A, Q)) throw Error(h31(A, Q, B));
        return {
            srcStat: Z,
            destStat: Y
        }
    }

    function YB2(A, Q, B, G, Z) {
        let Y = sH.resolve(sH.dirname(A)),
            J = sH.resolve(sH.dirname(B));
        if (J === Y || J === sH.parse(J).root) return Z();
        kWA.stat(J, {
            bigint: !0
        }, (X, I) => {
            if (X) {
                if (X.code === "ENOENT") return Z();
                return Z(X)
            }
            if (lTA(Q, I)) return Z(Error(h31(A, B, G)));
            return YB2(A, Q, J, G, Z)
        })
    }

    function JB2(A, Q, B, G) {
        let Z = sH.resolve(sH.dirname(A)),
            Y = sH.resolve(sH.dirname(B));
        if (Y === Z || Y === sH.parse(Y).root) return;
        let J;
        try {
            J = kWA.statSync(Y, {
                bigint: !0
            })
        } catch (X) {
            if (X.code === "ENOENT") return;
            throw X
        }
        if (lTA(Q, J)) throw Error(h31(A, B, G));
        return JB2(A, Q, Y, G)
    }

    function lTA(A, Q) {
        return Q.ino && Q.dev && Q.ino === A.ino && Q.dev === A.dev
    }

    function q70(A, Q) {
        let B = sH.resolve(A).split(sH.sep).filter((Z) => Z),
            G = sH.resolve(Q).split(sH.sep).filter((Z) => Z);
        return B.reduce((Z, Y, J) => Z && G[J] === Y, !0)
    }

    function h31(A, Q, B) {
        return `Cannot ${B} '${A}' to a subdirectory of itself, '${Q}'.`
    }
    XB2.exports = {
        checkPaths: G05,
        checkPathsSync: Z05,
        checkParentPaths: YB2,
        checkParentPathsSync: JB2,
        isSrcSubdir: q70,
        areIdentical: lTA
    }
});

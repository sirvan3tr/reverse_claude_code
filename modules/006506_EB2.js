var EB2 = U((s6Z, FB2) => {
    var yw = nD(),
        iTA = LA("path"),
        Y05 = zP().mkdirs,
        J05 = pa().pathExists,
        X05 = w70().utimesMillis,
        nTA = B2A();

    function I05(A, Q, B, G) {
        if (typeof B === "function" && !G) G = B, B = {};
        else if (typeof B === "function") B = {
            filter: B
        };
        if (G = G || function() {}, B = B || {}, B.clobber = "clobber" in B ? !!B.clobber : !0, B.overwrite = "overwrite" in B ? !!B.overwrite : B.clobber, B.preserveTimestamps && process.arch === "ia32") process.emitWarning(`Using the preserveTimestamps option in 32-bit node is not recommended;

	see https://github.com/jprichardson/node-fs-extra/issues/269`, "Warning", "fs-extra-WARN0001");
        nTA.checkPaths(A, Q, "copy", B, (Z, Y) => {
            if (Z) return G(Z);
            let {
                srcStat: J,
                destStat: X
            } = Y;
            nTA.checkParentPaths(A, J, Q, "copy", (I) => {
                if (I) return G(I);
                if (B.filter) return KB2(IB2, X, A, Q, B, G);
                return IB2(X, A, Q, B, G)
            })
        })
    }

    function IB2(A, Q, B, G, Z) {
        let Y = iTA.dirname(B);
        J05(Y, (J, X) => {
            if (J) return Z(J);
            if (X) return g31(A, Q, B, G, Z);
            Y05(Y, (I) => {
                if (I) return Z(I);
                return g31(A, Q, B, G, Z)
            })
        })
    }

    function KB2(A, Q, B, G, Z, Y) {
        Promise.resolve(Z.filter(B, G)).then((J) => {
            if (J) return A(Q, B, G, Z, Y);
            return Y()
        }, (J) => Y(J))
    }

    function W05(A, Q, B, G, Z) {
        if (G.filter) return KB2(g31, A, Q, B, G, Z);
        return g31(A, Q, B, G, Z)
    }

    function g31(A, Q, B, G, Z) {
        (G.dereference ? yw.stat : yw.lstat)(Q, (J, X) => {
            if (J) return Z(J);
            if (X.isDirectory()) return z05(X, A, Q, B, G, Z);
            else if (X.isFile() || X.isCharacterDevice() || X.isBlockDevice()) return K05(X, A, Q, B, G, Z);
            else if (X.isSymbolicLink()) return U05(A, Q, B, G, Z);
            else if (X.isSocket()) return Z(Error(`Cannot copy a socket file: ${Q}`));
            else if (X.isFIFO()) return Z(Error(`Cannot copy a FIFO pipe: ${Q}`));
            return Z(Error(`Unknown file: ${Q}`))
        })
    }

    function K05(A, Q, B, G, Z, Y) {
        if (!Q) return VB2(A, B, G, Z, Y);
        return V05(A, B, G, Z, Y)
    }

    function V05(A, Q, B, G, Z) {
        if (G.overwrite) yw.unlink(B, (Y) => {
            if (Y) return Z(Y);
            return VB2(A, Q, B, G, Z)
        });
        else if (G.errorOnExist) return Z(Error(`'${B}' already exists`));
        else return Z()
    }

    function VB2(A, Q, B, G, Z) {
        yw.copyFile(Q, B, (Y) => {
            if (Y) return Z(Y);
            if (G.preserveTimestamps) return H05(A.mode, Q, B, Z);
            return u31(B, A.mode, Z)
        })
    }

    function H05(A, Q, B, G) {
        if (D05(A)) return F05(B, A, (Z) => {
            if (Z) return G(Z);
            return WB2(A, Q, B, G)
        });
        return WB2(A, Q, B, G)
    }

    function D05(A) {
        return (A & 128) === 0
    }

    function F05(A, Q, B) {
        return u31(A, Q | 128, B)
    }

    function WB2(A, Q, B, G) {
        E05(Q, B, (Z) => {
            if (Z) return G(Z);
            return u31(B, A, G)
        })
    }

    function u31(A, Q, B) {
        return yw.chmod(A, Q, B)
    }

    function E05(A, Q, B) {
        yw.stat(A, (G, Z) => {
            if (G) return B(G);
            return X05(Q, Z.atime, Z.mtime, B)
        })
    }

    function z05(A, Q, B, G, Z, Y) {
        if (!Q) return C05(A.mode, B, G, Z, Y);
        return HB2(B, G, Z, Y)
    }

    function C05(A, Q, B, G, Z) {
        yw.mkdir(B, (Y) => {
            if (Y) return Z(Y);
            HB2(Q, B, G, (J) => {
                if (J) return Z(J);
                return u31(B, A, Z)
            })
        })
    }

    function HB2(A, Q, B, G) {
        yw.readdir(A, (Z, Y) => {
            if (Z) return G(Z);
            return DB2(Y, A, Q, B, G)
        })
    }

    function DB2(A, Q, B, G, Z) {
        let Y = A.pop();
        if (!Y) return Z();
        return $05(A, Y, Q, B, G, Z)
    }

    function $05(A, Q, B, G, Z, Y) {
        let J = iTA.join(B, Q),
            X = iTA.join(G, Q);
        nTA.checkPaths(J, X, "copy", Z, (I, W) => {
            if (I) return Y(I);
            let {
                destStat: K
            } = W;
            W05(K, J, X, Z, (V) => {
                if (V) return Y(V);
                return DB2(A, B, G, Z, Y)
            })
        })
    }

    function U05(A, Q, B, G, Z) {
        yw.readlink(Q, (Y, J) => {
            if (Y) return Z(Y);
            if (G.dereference) J = iTA.resolve(process.cwd(), J);
            if (!A) return yw.symlink(J, B, Z);
            else yw.readlink(B, (X, I) => {
                if (X) {
                    if (X.code === "EINVAL" || X.code === "UNKNOWN") return yw.symlink(J, B, Z);
                    return Z(X)
                }
                if (G.dereference) I = iTA.resolve(process.cwd(), I);
                if (nTA.isSrcSubdir(J, I)) return Z(Error(`Cannot copy '${J}' to a subdirectory of itself, '${I}'.`));
                if (A.isDirectory() && nTA.isSrcSubdir(I, J)) return Z(Error(`Cannot overwrite '${I}' with '${J}'.`));
                return w05(J, B, Z)
            })
        })
    }

    function w05(A, Q, B) {
        yw.unlink(Q, (G) => {
            if (G) return B(G);
            return yw.symlink(A, Q, B)
        })
    }
    FB2.exports = I05
});

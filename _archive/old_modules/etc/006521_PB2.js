var PB2 = U((A8Z, TB2) => {
    var NB2 = nD(),
        RB2 = LA("path"),
        oZ = LA("assert"),
        rTA = process.platform === "win32";

    function _B2(A) {
        ["unlink", "chmod", "stat", "lstat", "rmdir", "readdir"].forEach((B) => {
            A[B] = A[B] || NB2[B], B = B + "Sync", A[B] = A[B] || NB2[B]
        }), A.maxBusyTries = A.maxBusyTries || 3
    }

    function L70(A, Q, B) {
        let G = 0;
        if (typeof Q === "function") B = Q, Q = {};
        oZ(A, "rimraf: missing path"), oZ.strictEqual(typeof A, "string", "rimraf: path should be a string"), oZ.strictEqual(typeof B, "function", "rimraf: callback function required"), oZ(Q, "rimraf: invalid options argument provided"), oZ.strictEqual(typeof Q, "object", "rimraf: options should be object"), _B2(Q), LB2(A, Q, function Z(Y) {
            if (Y) {
                if ((Y.code === "EBUSY" || Y.code === "ENOTEMPTY" || Y.code === "EPERM") && G < Q.maxBusyTries) {
                    G++;
                    let J = G * 100;
                    return setTimeout(() => LB2(A, Q, Z), J)
                }
                if (Y.code === "ENOENT") Y = null
            }
            B(Y)
        })
    }

    function LB2(A, Q, B) {
        oZ(A), oZ(Q), oZ(typeof B === "function"), Q.lstat(A, (G, Z) => {
            if (G && G.code === "ENOENT") return B(null);
            if (G && G.code === "EPERM" && rTA) return OB2(A, Q, G, B);
            if (Z && Z.isDirectory()) return d31(A, Q, G, B);
            Q.unlink(A, (Y) => {
                if (Y) {
                    if (Y.code === "ENOENT") return B(null);
                    if (Y.code === "EPERM") return rTA ? OB2(A, Q, Y, B) : d31(A, Q, Y, B);
                    if (Y.code === "EISDIR") return d31(A, Q, Y, B)
                }
                return B(Y)
            })
        })
    }

    function OB2(A, Q, B, G) {
        oZ(A), oZ(Q), oZ(typeof G === "function"), Q.chmod(A, 438, (Z) => {
            if (Z) G(Z.code === "ENOENT" ? null : B);
            else Q.stat(A, (Y, J) => {
                if (Y) G(Y.code === "ENOENT" ? null : B);
                else if (J.isDirectory()) d31(A, Q, B, G);
                else Q.unlink(A, G)
            })
        })
    }

    function MB2(A, Q, B) {
        let G;
        oZ(A), oZ(Q);
        try {
            Q.chmodSync(A, 438)
        } catch (Z) {
            if (Z.code === "ENOENT") return;
            else throw B
        }
        try {
            G = Q.statSync(A)
        } catch (Z) {
            if (Z.code === "ENOENT") return;
            else throw B
        }
        if (G.isDirectory()) p31(A, Q, B);
        else Q.unlinkSync(A)
    }

    function d31(A, Q, B, G) {
        oZ(A), oZ(Q), oZ(typeof G === "function"), Q.rmdir(A, (Z) => {
            if (Z && (Z.code === "ENOTEMPTY" || Z.code === "EEXIST" || Z.code === "EPERM")) h05(A, Q, G);
            else if (Z && Z.code === "ENOTDIR") G(B);
            else G(Z)
        })
    }

    function h05(A, Q, B) {
        oZ(A), oZ(Q), oZ(typeof B === "function"), Q.readdir(A, (G, Z) => {
            if (G) return B(G);
            let Y = Z.length,
                J;
            if (Y === 0) return Q.rmdir(A, B);
            Z.forEach((X) => {
                L70(RB2.join(A, X), Q, (I) => {
                    if (J) return;
                    if (I) return B(J = I);
                    if (--Y === 0) Q.rmdir(A, B)
                })
            })
        })
    }

    function jB2(A, Q) {
        let B;
        Q = Q || {}, _B2(Q), oZ(A, "rimraf: missing path"), oZ.strictEqual(typeof A, "string", "rimraf: path should be a string"), oZ(Q, "rimraf: missing options"), oZ.strictEqual(typeof Q, "object", "rimraf: options should be object");
        try {
            B = Q.lstatSync(A)
        } catch (G) {
            if (G.code === "ENOENT") return;
            if (G.code === "EPERM" && rTA) MB2(A, Q, G)
        }
        try {
            if (B && B.isDirectory()) p31(A, Q, null);
            else Q.unlinkSync(A)
        } catch (G) {
            if (G.code === "ENOENT") return;
            else if (G.code === "EPERM") return rTA ? MB2(A, Q, G) : p31(A, Q, G);
            else if (G.code !== "EISDIR") throw G;
            p31(A, Q, G)
        }
    }

    function p31(A, Q, B) {
        oZ(A), oZ(Q);
        try {
            Q.rmdirSync(A)
        } catch (G) {
            if (G.code === "ENOTDIR") throw B;
            else if (G.code === "ENOTEMPTY" || G.code === "EEXIST" || G.code === "EPERM") g05(A, Q);
            else if (G.code !== "ENOENT") throw G
        }
    }

    function g05(A, Q) {
        if (oZ(A), oZ(Q), Q.readdirSync(A).forEach((B) => jB2(RB2.join(A, B), Q)), rTA) {
            let B = Date.now();
            do try {
                return Q.rmdirSync(A, Q)
            } catch {}
            while (Date.now() - B < 500)
        } else return Q.rmdirSync(A, Q)
    }
    TB2.exports = L70;
    L70.sync = jB2
});

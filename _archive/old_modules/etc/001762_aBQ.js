var aBQ = U((Sd7, nBQ) => {
    var fc = LA("constants"),
        Y24 = process.cwd,
        mmA = null,
        J24 = process.env.GRACEFUL_FS_PLATFORM || process.platform;
    process.cwd = function() {
        if (!mmA) mmA = Y24.call(process);
        return mmA
    };
    try {
        process.cwd()
    } catch (A) {}
    if (typeof process.chdir === "function") {
        if (dmA = process.chdir, process.chdir = function(A) {
                mmA = null, dmA.call(process, A)
            }, Object.setPrototypeOf) Object.setPrototypeOf(process.chdir, dmA)
    }
    var dmA;
    nBQ.exports = X24;

    function X24(A) {
        if (fc.hasOwnProperty("O_SYMLINK") && process.version.match(/^v0\.6\.[0-2]|^v0\.5\./)) Q(A);
        if (!A.lutimes) B(A);
        if (A.chown = Y(A.chown), A.fchown = Y(A.fchown), A.lchown = Y(A.lchown), A.chmod = G(A.chmod), A.fchmod = G(A.fchmod), A.lchmod = G(A.lchmod), A.chownSync = J(A.chownSync), A.fchownSync = J(A.fchownSync), A.lchownSync = J(A.lchownSync), A.chmodSync = Z(A.chmodSync), A.fchmodSync = Z(A.fchmodSync), A.lchmodSync = Z(A.lchmodSync), A.stat = X(A.stat), A.fstat = X(A.fstat), A.lstat = X(A.lstat), A.statSync = I(A.statSync), A.fstatSync = I(A.fstatSync), A.lstatSync = I(A.lstatSync), A.chmod && !A.lchmod) A.lchmod = function(K, V, H) {
            if (H) process.nextTick(H)
        }, A.lchmodSync = function() {};
        if (A.chown && !A.lchown) A.lchown = function(K, V, H, D) {
            if (D) process.nextTick(D)
        }, A.lchownSync = function() {};
        if (J24 === "win32") A.rename = typeof A.rename !== "function" ? A.rename : function(K) {
            function V(H, D, F) {
                var E = Date.now(),
                    z = 0;
                K(H, D, function $(L) {
                    if (L && (L.code === "EACCES" || L.code === "EPERM" || L.code === "EBUSY") && Date.now() - E < 60000) {
                        if (setTimeout(function() {
                                A.stat(D, function(N, M) {
                                    if (N && N.code === "ENOENT") K(H, D, $);
                                    else F(L)
                                })
                            }, z), z < 100) z += 10;
                        return
                    }
                    if (F) F(L)
                })
            }
            if (Object.setPrototypeOf) Object.setPrototypeOf(V, K);
            return V
        }(A.rename);
        A.read = typeof A.read !== "function" ? A.read : function(K) {
            function V(H, D, F, E, z, $) {
                var L;
                if ($ && typeof $ === "function") {
                    var N = 0;
                    L = function(M, R, j) {
                        if (M && M.code === "EAGAIN" && N < 10) return N++, K.call(A, H, D, F, E, z, L);
                        $.apply(this, arguments)
                    }
                }
                return K.call(A, H, D, F, E, z, L)
            }
            if (Object.setPrototypeOf) Object.setPrototypeOf(V, K);
            return V
        }(A.read), A.readSync = typeof A.readSync !== "function" ? A.readSync : function(K) {
            return function(V, H, D, F, E) {
                var z = 0;
                while (!0) try {
                    return K.call(A, V, H, D, F, E)
                } catch ($) {
                    if ($.code === "EAGAIN" && z < 10) {
                        z++;
                        continue
                    }
                    throw $
                }
            }
        }(A.readSync);

        function Q(K) {
            K.lchmod = function(V, H, D) {
                K.open(V, fc.O_WRONLY | fc.O_SYMLINK, H, function(F, E) {
                    if (F) {
                        if (D) D(F);
                        return
                    }
                    K.fchmod(E, H, function(z) {
                        K.close(E, function($) {
                            if (D) D(z || $)
                        })
                    })
                })
            }, K.lchmodSync = function(V, H) {
                var D = K.openSync(V, fc.O_WRONLY | fc.O_SYMLINK, H),
                    F = !0,
                    E;
                try {
                    E = K.fchmodSync(D, H), F = !1
                } finally {
                    if (F) try {
                        K.closeSync(D)
                    } catch (z) {} else K.closeSync(D)
                }
                return E
            }
        }

        function B(K) {
            if (fc.hasOwnProperty("O_SYMLINK") && K.futimes) K.lutimes = function(V, H, D, F) {
                K.open(V, fc.O_SYMLINK, function(E, z) {
                    if (E) {
                        if (F) F(E);
                        return
                    }
                    K.futimes(z, H, D, function($) {
                        K.close(z, function(L) {
                            if (F) F($ || L)
                        })
                    })
                })
            }, K.lutimesSync = function(V, H, D) {
                var F = K.openSync(V, fc.O_SYMLINK),
                    E, z = !0;
                try {
                    E = K.futimesSync(F, H, D), z = !1
                } finally {
                    if (z) try {
                        K.closeSync(F)
                    } catch ($) {} else K.closeSync(F)
                }
                return E
            };
            else if (K.futimes) K.lutimes = function(V, H, D, F) {
                if (F) process.nextTick(F)
            }, K.lutimesSync = function() {}
        }

        function G(K) {
            if (!K) return K;
            return function(V, H, D) {
                return K.call(A, V, H, function(F) {
                    if (W(F)) F = null;
                    if (D) D.apply(this, arguments)
                })
            }
        }

        function Z(K) {
            if (!K) return K;
            return function(V, H) {
                try {
                    return K.call(A, V, H)
                } catch (D) {
                    if (!W(D)) throw D
                }
            }
        }

        function Y(K) {
            if (!K) return K;
            return function(V, H, D, F) {
                return K.call(A, V, H, D, function(E) {
                    if (W(E)) E = null;
                    if (F) F.apply(this, arguments)
                })
            }
        }

        function J(K) {
            if (!K) return K;
            return function(V, H, D) {
                try {
                    return K.call(A, V, H, D)
                } catch (F) {
                    if (!W(F)) throw F
                }
            }
        }

        function X(K) {
            if (!K) return K;
            return function(V, H, D) {
                if (typeof H === "function") D = H, H = null;

                function F(E, z) {
                    if (z) {
                        if (z.uid < 0) z.uid += 4294967296;
                        if (z.gid < 0) z.gid += 4294967296
                    }
                    if (D) D.apply(this, arguments)
                }
                return H ? K.call(A, V, H, F) : K.call(A, V, F)
            }
        }

        function I(K) {
            if (!K) return K;
            return function(V, H) {
                var D = H ? K.call(A, V, H) : K.call(A, V);
                if (D) {
                    if (D.uid < 0) D.uid += 4294967296;
                    if (D.gid < 0) D.gid += 4294967296
                }
                return D
            }
        }

        function W(K) {
            if (!K) return !0;
            if (K.code === "ENOSYS") return !0;
            var V = !process.getuid || process.getuid() !== 0;
            if (V) {
                if (K.code === "EINVAL" || K.code === "EPERM") return !0
            }
            return !1
        }
    }
});

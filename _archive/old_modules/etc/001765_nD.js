var nD = U((vd7, Uq1) => {
    var FX = LA("fs"),
        V24 = aBQ(),
        H24 = sBQ(),
        D24 = eBQ(),
        pmA = LA("util"),
        iD, lmA;
    if (typeof Symbol === "function" && typeof Symbol.for === "function") iD = Symbol.for("graceful-fs.queue"), lmA = Symbol.for("graceful-fs.previous");
    else iD = "___graceful-fs.queue", lmA = "___graceful-fs.previous";

    function F24() {}

    function Q2Q(A, Q) {
        Object.defineProperty(A, iD, {
            get: function() {
                return Q
            }
        })
    }
    var Ue = F24;
    if (pmA.debuglog) Ue = pmA.debuglog("gfs4");
    else if (/\bgfs4\b/i.test(process.env.NODE_DEBUG || "")) Ue = function() {
        var A = pmA.format.apply(pmA, arguments);
        A = "GFS4: " + A.split(/\n/).join(`
GFS4: `), console.error(A)
    };
    if (!FX[iD]) {
        if (zq1 = global[iD] || [], Q2Q(FX, zq1), FX.close = function(A) {
                function Q(B, G) {
                    return A.call(FX, B, function(Z) {
                        if (!Z) A2Q();
                        if (typeof G === "function") G.apply(this, arguments)
                    })
                }
                return Object.defineProperty(Q, lmA, {
                    value: A
                }), Q
            }(FX.close), FX.closeSync = function(A) {
                function Q(B) {
                    A.apply(FX, arguments), A2Q()
                }
                return Object.defineProperty(Q, lmA, {
                    value: A
                }), Q
            }(FX.closeSync), /\bgfs4\b/i.test(process.env.NODE_DEBUG || "")) process.on("exit", function() {
            Ue(FX[iD]), LA("assert").equal(FX[iD].length, 0)
        })
    }
    var zq1;
    if (!global[iD]) Q2Q(global, FX[iD]);
    Uq1.exports = Cq1(D24(FX));
    if (process.env.TEST_GRACEFUL_FS_GLOBAL_PATCH && !FX.__patched) Uq1.exports = Cq1(FX), FX.__patched = !0;

    function Cq1(A) {
        V24(A), A.gracefulify = Cq1, A.createReadStream = R, A.createWriteStream = j;
        var Q = A.readFile;
        A.readFile = B;

        function B(S, u, g) {
            if (typeof u === "function") g = u, u = null;
            return s(S, u, g);

            function s(c, v, d, e) {
                return Q(c, v, function(QA) {
                    if (QA && (QA.code === "EMFILE" || QA.code === "ENFILE")) X5A([s, [c, v, d], QA, e || Date.now(), Date.now()]);
                    else if (typeof d === "function") d.apply(this, arguments)
                })
            }
        }
        var G = A.writeFile;
        A.writeFile = Z;

        function Z(S, u, g, s) {
            if (typeof g === "function") s = g, g = null;
            return c(S, u, g, s);

            function c(v, d, e, QA, TA) {
                return G(v, d, e, function(wA) {
                    if (wA && (wA.code === "EMFILE" || wA.code === "ENFILE")) X5A([c, [v, d, e, QA], wA, TA || Date.now(), Date.now()]);
                    else if (typeof QA === "function") QA.apply(this, arguments)
                })
            }
        }
        var Y = A.appendFile;
        if (Y) A.appendFile = J;

        function J(S, u, g, s) {
            if (typeof g === "function") s = g, g = null;
            return c(S, u, g, s);

            function c(v, d, e, QA, TA) {
                return Y(v, d, e, function(wA) {
                    if (wA && (wA.code === "EMFILE" || wA.code === "ENFILE")) X5A([c, [v, d, e, QA], wA, TA || Date.now(), Date.now()]);
                    else if (typeof QA === "function") QA.apply(this, arguments)
                })
            }
        }
        var X = A.copyFile;
        if (X) A.copyFile = I;

        function I(S, u, g, s) {
            if (typeof g === "function") s = g, g = 0;
            return c(S, u, g, s);

            function c(v, d, e, QA, TA) {
                return X(v, d, e, function(wA) {
                    if (wA && (wA.code === "EMFILE" || wA.code === "ENFILE")) X5A([c, [v, d, e, QA], wA, TA || Date.now(), Date.now()]);
                    else if (typeof QA === "function") QA.apply(this, arguments)
                })
            }
        }
        var W = A.readdir;
        A.readdir = V;
        var K = /^v[0-5]\./;

        function V(S, u, g) {
            if (typeof u === "function") g = u, u = null;
            var s = K.test(process.version) ? function(d, e, QA, TA) {
                return W(d, c(d, e, QA, TA))
            } : function(d, e, QA, TA) {
                return W(d, e, c(d, e, QA, TA))
            };
            return s(S, u, g);

            function c(v, d, e, QA) {
                return function(TA, wA) {
                    if (TA && (TA.code === "EMFILE" || TA.code === "ENFILE")) X5A([s, [v, d, e], TA, QA || Date.now(), Date.now()]);
                    else {
                        if (wA && wA.sort) wA.sort();
                        if (typeof e === "function") e.call(this, TA, wA)
                    }
                }
            }
        }
        if (process.version.substr(0, 4) === "v0.8") {
            var H = H24(A);
            $ = H.ReadStream, N = H.WriteStream
        }
        var D = A.ReadStream;
        if (D) $.prototype = Object.create(D.prototype), $.prototype.open = L;
        var F = A.WriteStream;
        if (F) N.prototype = Object.create(F.prototype), N.prototype.open = M;
        Object.defineProperty(A, "ReadStream", {
            get: function() {
                return $
            },
            set: function(S) {
                $ = S
            },
            enumerable: !0,
            configurable: !0
        }), Object.defineProperty(A, "WriteStream", {
            get: function() {
                return N
            },
            set: function(S) {
                N = S
            },
            enumerable: !0,
            configurable: !0
        });
        var E = $;
        Object.defineProperty(A, "FileReadStream", {
            get: function() {
                return E
            },
            set: function(S) {
                E = S
            },
            enumerable: !0,
            configurable: !0
        });
        var z = N;
        Object.defineProperty(A, "FileWriteStream", {
            get: function() {
                return z
            },
            set: function(S) {
                z = S
            },
            enumerable: !0,
            configurable: !0
        });

        function $(S, u) {
            if (this instanceof $) return D.apply(this, arguments), this;
            else return $.apply(Object.create($.prototype), arguments)
        }

        function L() {
            var S = this;
            b(S.path, S.flags, S.mode, function(u, g) {
                if (u) {
                    if (S.autoClose) S.destroy();
                    S.emit("error", u)
                } else S.fd = g, S.emit("open", g), S.read()
            })
        }

        function N(S, u) {
            if (this instanceof N) return F.apply(this, arguments), this;
            else return N.apply(Object.create(N.prototype), arguments)
        }

        function M() {
            var S = this;
            b(S.path, S.flags, S.mode, function(u, g) {
                if (u) S.destroy(), S.emit("error", u);
                else S.fd = g, S.emit("open", g)
            })
        }

        function R(S, u) {
            return new A.ReadStream(S, u)
        }

        function j(S, u) {
            return new A.WriteStream(S, u)
        }
        var P = A.open;
        A.open = b;

        function b(S, u, g, s) {
            if (typeof g === "function") s = g, g = null;
            return c(S, u, g, s);

            function c(v, d, e, QA, TA) {
                return P(v, d, e, function(wA, zA) {
                    if (wA && (wA.code === "EMFILE" || wA.code === "ENFILE")) X5A([c, [v, d, e, QA], wA, TA || Date.now(), Date.now()]);
                    else if (typeof QA === "function") QA.apply(this, arguments)
                })
            }
        }
        return A
    }

    function X5A(A) {
        Ue("ENQUEUE", A[0].name, A[1]), FX[iD].push(A), $q1()
    }
    var cmA;

    function A2Q() {
        var A = Date.now();
        for (var Q = 0; Q < FX[iD].length; ++Q)
            if (FX[iD][Q].length > 2) FX[iD][Q][3] = A, FX[iD][Q][4] = A;
        $q1()
    }

    function $q1() {
        if (clearTimeout(cmA), cmA = void 0, FX[iD].length === 0) return;
        var A = FX[iD].shift(),
            Q = A[0],
            B = A[1],
            G = A[2],
            Z = A[3],
            Y = A[4];
        if (Z === void 0) Ue("RETRY", Q.name, B), Q.apply(null, B);
        else if (Date.now() - Z >= 60000) {
            Ue("TIMEOUT", Q.name, B);
            var J = B.pop();
            if (typeof J === "function") J.call(null, G)
        } else {
            var X = Date.now() - Y,
                I = Math.max(Y - Z, 1),
                W = Math.min(I * 1.2, 100);
            if (X >= W) Ue("RETRY", Q.name, B), Q.apply(null, B.concat([Z]));
            else FX[iD].push(A)
        }
        if (cmA === void 0) cmA = setTimeout($q1, 0)
    }
});

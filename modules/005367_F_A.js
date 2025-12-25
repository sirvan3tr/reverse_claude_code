var F_A = O(() => {
    aT.prototype = {
        diff: function(Q, B) {
            var G, Z = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {},
                Y = Z.callback;
            if (typeof Z === "function") Y = Z, Z = {};
            var J = this;

            function X(M) {
                if (M = J.postProcess(M, Z), Y) return setTimeout(function() {
                    Y(M)
                }, 0), !0;
                else return M
            }
            Q = this.castInput(Q, Z), B = this.castInput(B, Z), Q = this.removeEmpty(this.tokenize(Q, Z)), B = this.removeEmpty(this.tokenize(B, Z));
            var I = B.length,
                W = Q.length,
                K = 1,
                V = I + W;
            if (Z.maxEditLength != null) V = Math.min(V, Z.maxEditLength);
            var H = (G = Z.timeout) !== null && G !== void 0 ? G : 1 / 0,
                D = Date.now() + H,
                F = [{
                    oldPos: -1,
                    lastComponent: void 0
                }],
                E = this.extractCommon(F[0], B, Q, 0, Z);
            if (F[0].oldPos + 1 >= W && E + 1 >= I) return X(CdB(J, F[0].lastComponent, B, Q, J.useLongestToken));
            var z = -1 / 0,
                $ = 1 / 0;

            function L() {
                for (var M = Math.max(z, -K); M <= Math.min($, K); M += 2) {
                    var R = void 0,
                        j = F[M - 1],
                        P = F[M + 1];
                    if (j) F[M - 1] = void 0;
                    var b = !1;
                    if (P) {
                        var S = P.oldPos - M;
                        b = P && 0 <= S && S < I
                    }
                    var u = j && j.oldPos + 1 < W;
                    if (!b && !u) {
                        F[M] = void 0;
                        continue
                    }
                    if (!u || b && j.oldPos < P.oldPos) R = J.addToPath(P, !0, !1, 0, Z);
                    else R = J.addToPath(j, !1, !0, 1, Z);
                    if (E = J.extractCommon(R, B, Q, M, Z), R.oldPos + 1 >= W && E + 1 >= I) return X(CdB(J, R.lastComponent, B, Q, J.useLongestToken));
                    else {
                        if (F[M] = R, R.oldPos + 1 >= W) $ = Math.min($, M - 1);
                        if (E + 1 >= I) z = Math.max(z, M + 1)
                    }
                }
                K++
            }
            if (Y)(function M() {
                setTimeout(function() {
                    if (K > V || Date.now() > D) return Y();
                    if (!L()) M()
                }, 0)
            })();
            else
                while (K <= V && Date.now() <= D) {
                    var N = L();
                    if (N) return N
                }
        },
        addToPath: function(Q, B, G, Z, Y) {
            var J = Q.lastComponent;
            if (J && !Y.oneChangePerToken && J.added === B && J.removed === G) return {
                oldPos: Q.oldPos + Z,
                lastComponent: {
                    count: J.count + 1,
                    added: B,
                    removed: G,
                    previousComponent: J.previousComponent
                }
            };
            else return {
                oldPos: Q.oldPos + Z,
                lastComponent: {
                    count: 1,
                    added: B,
                    removed: G,
                    previousComponent: J
                }
            }
        },
        extractCommon: function(Q, B, G, Z, Y) {
            var J = B.length,
                X = G.length,
                I = Q.oldPos,
                W = I - Z,
                K = 0;
            while (W + 1 < J && I + 1 < X && this.equals(G[I + 1], B[W + 1], Y))
                if (W++, I++, K++, Y.oneChangePerToken) Q.lastComponent = {
                    count: 1,
                    previousComponent: Q.lastComponent,
                    added: !1,
                    removed: !1
                };
            if (K && !Y.oneChangePerToken) Q.lastComponent = {
                count: K,
                previousComponent: Q.lastComponent,
                added: !1,
                removed: !1
            };
            return Q.oldPos = I, W
        },
        equals: function(Q, B, G) {
            if (G.comparator) return G.comparator(Q, B);
            else return Q === B || G.ignoreCase && Q.toLowerCase() === B.toLowerCase()
        },
        removeEmpty: function(Q) {
            var B = [];
            for (var G = 0; G < Q.length; G++)
                if (Q[G]) B.push(Q[G]);
            return B
        },
        castInput: function(Q) {
            return Q
        },
        tokenize: function(Q) {
            return Array.from(Q)
        },
        join: function(Q) {
            return Q.join("")
        },
        postProcess: function(Q) {
            return Q
        }
    };
    YnG = new aT;
    UP3 = new RegExp("[".concat(C91, "]+|\\s+|[^").concat(C91, "]"), "ug"), U91 = new aT;
    U91.equals = function(A, Q, B) {
        if (B.ignoreCase) A = A.toLowerCase(), Q = Q.toLowerCase();
        return A.trim() === Q.trim()
    };
    U91.tokenize = function(A) {
        var Q = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
            B;
        if (Q.intlSegmenter) {
            if (Q.intlSegmenter.resolvedOptions().granularity != "word") throw Error('The segmenter passed must have a granularity of "word"');
            B = Array.from(Q.intlSegmenter.segment(A), function(Y) {
                return Y.segment
            })
        } else B = A.match(UP3) || [];
        var G = [],
            Z = null;
        return B.forEach(function(Y) {
            if (/\s/.test(Y))
                if (Z == null) G.push(Y);
                else G.push(G.pop() + Y);
            else if (/\s/.test(Z))
                if (G[G.length - 1] == Z) G.push(G.pop() + Y);
                else G.push(Z + Y);
            else G.push(Y);
            Z = Y
        }), G
    };
    U91.join = function(A) {
        return A.map(function(Q, B) {
            if (B == 0) return Q;
            else return Q.replace(/^\s+/, "")
        }).join("")
    };
    U91.postProcess = function(A, Q) {
        if (!A || Q.oneChangePerToken) return A;
        var B = null,
            G = null,
            Z = null;
        if (A.forEach(function(Y) {
                if (Y.added) G = Y;
                else if (Y.removed) Z = Y;
                else {
                    if (G || Z) qdB(B, Z, G, Y);
                    B = Y, G = null, Z = null
                }
            }), G || Z) qdB(B, Z, G, null);
        return A
    };
    OdB = new aT;
    OdB.tokenize = function(A) {
        var Q = new RegExp("(\\r?\\n)|[".concat(C91, "]+|[^\\S\\n\\r]+|[^").concat(C91, "]"), "ug");
        return A.match(Q) || []
    };
    w91 = new aT;
    w91.tokenize = function(A, Q) {
        if (Q.stripTrailingCr) A = A.replace(/\r\n/g, `
`);
        var B = [],
            G = A.split(/(\n|\r\n)/);
        if (!G[G.length - 1]) G.pop();
        for (var Z = 0; Z < G.length; Z++) {
            var Y = G[Z];
            if (Z % 2 && !Q.newlineIsToken) B[B.length - 1] += Y;
            else B.push(Y)
        }
        return B
    };
    w91.equals = function(A, Q, B) {
        if (B.ignoreWhitespace) {
            if (!B.newlineIsToken || !A.includes(`
`)) A = A.trim();
            if (!B.newlineIsToken || !Q.includes(`
`)) Q = Q.trim()
        } else if (B.ignoreNewlineAtEof && !B.newlineIsToken) {
            if (A.endsWith(`
`)) A = A.slice(0, -1);
            if (Q.endsWith(`
`)) Q = Q.slice(0, -1)
        }
        return aT.prototype.equals.call(this, A, Q, B)
    };
    wP3 = new aT;
    wP3.tokenize = function(A) {
        return A.split(/(\S.+?[.!?])(?=\s+|$)/)
    };
    qP3 = new aT;
    qP3.tokenize = function(A) {
        return A.split(/([{}:;,]|\s+)/)
    };
    H_A = new aT;
    H_A.useLongestToken = !0;
    H_A.tokenize = w91.tokenize;
    H_A.castInput = function(A, Q) {
        var {
            undefinedReplacement: B,
            stringifyReplacer: G
        } = Q, Z = G === void 0 ? function(Y, J) {
            return typeof J > "u" ? B : J
        } : G;
        return typeof A === "string" ? A : JSON.stringify(IQ0(A, null, null, Z), Z, "  ")
    };
    H_A.equals = function(A, Q, B) {
        return aT.prototype.equals.call(H_A, A.replace(/,([\r\n])/g, "$1"), Q.replace(/,([\r\n])/g, "$1"), B)
    };
    WQ0 = new aT;
    WQ0.tokenize = function(A) {
        return A.slice()
    };
    WQ0.join = WQ0.removeEmpty = function(A) {
        return A
    }
});


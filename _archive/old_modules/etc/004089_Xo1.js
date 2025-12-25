var Xo1 = U((VwG, K01) => {
    /*! *****************************************************************************
    Copyright (c) Microsoft Corporation.

    Permission to use, copy, modify, and/or distribute this software for any
    purpose with or without fee is hereby granted.

    THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
    REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
    AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
    INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
    LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
    OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
    PERFORMANCE OF THIS SOFTWARE.
    ***************************************************************************** */
    var KqB, VqB, HqB, DqB, FqB, EqB, zqB, CqB, $qB, W01, Jo1, UqB, wqB, TJA, qqB, NqB, LqB, OqB, MqB, RqB, _qB, jqB, TqB;
    (function(A) {
        var Q = typeof global === "object" ? global : typeof self === "object" ? self : typeof this === "object" ? this : {};
        if (typeof define === "function" && define.amd) define("tslib", ["exports"], function(G) {
            A(B(Q, B(G)))
        });
        else if (typeof K01 === "object" && typeof VwG === "object") A(B(Q, B(VwG)));
        else A(B(Q));

        function B(G, Z) {
            if (G !== Q)
                if (typeof Object.create === "function") Object.defineProperty(G, "__esModule", {
                    value: !0
                });
                else G.__esModule = !0;
            return function(Y, J) {
                return G[Y] = Z ? Z(Y, J) : J
            }
        }
    })(function(A) {
        var Q = Object.setPrototypeOf || {
            __proto__: []
        }
        instanceof Array && function(B, G) {
            B.__proto__ = G
        } || function(B, G) {
            for (var Z in G)
                if (G.hasOwnProperty(Z)) B[Z] = G[Z]
        };
        KqB = function(B, G) {
            Q(B, G);

            function Z() {
                this.constructor = B
            }
            B.prototype = G === null ? Object.create(G) : (Z.prototype = G.prototype, new Z)
        }, VqB = Object.assign || function(B) {
            for (var G, Z = 1, Y = arguments.length; Z < Y; Z++) {
                G = arguments[Z];
                for (var J in G)
                    if (Object.prototype.hasOwnProperty.call(G, J)) B[J] = G[J]
            }
            return B
        }, HqB = function(B, G) {
            var Z = {};
            for (var Y in B)
                if (Object.prototype.hasOwnProperty.call(B, Y) && G.indexOf(Y) < 0) Z[Y] = B[Y];
            if (B != null && typeof Object.getOwnPropertySymbols === "function") {
                for (var J = 0, Y = Object.getOwnPropertySymbols(B); J < Y.length; J++)
                    if (G.indexOf(Y[J]) < 0 && Object.prototype.propertyIsEnumerable.call(B, Y[J])) Z[Y[J]] = B[Y[J]]
            }
            return Z
        }, DqB = function(B, G, Z, Y) {
            var J = arguments.length,
                X = J < 3 ? G : Y === null ? Y = Object.getOwnPropertyDescriptor(G, Z) : Y,
                I;
            if (typeof Reflect === "object" && typeof Reflect.decorate === "function") X = Reflect.decorate(B, G, Z, Y);
            else
                for (var W = B.length - 1; W >= 0; W--)
                    if (I = B[W]) X = (J < 3 ? I(X) : J > 3 ? I(G, Z, X) : I(G, Z)) || X;
            return J > 3 && X && Object.defineProperty(G, Z, X), X
        }, FqB = function(B, G) {
            return function(Z, Y) {
                G(Z, Y, B)
            }
        }, EqB = function(B, G) {
            if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(B, G)
        }, zqB = function(B, G, Z, Y) {
            function J(X) {
                return X instanceof Z ? X : new Z(function(I) {
                    I(X)
                })
            }
            return new(Z || (Z = Promise))(function(X, I) {
                function W(H) {
                    try {
                        V(Y.next(H))
                    } catch (D) {
                        I(D)
                    }
                }

                function K(H) {
                    try {
                        V(Y.throw(H))
                    } catch (D) {
                        I(D)
                    }
                }

                function V(H) {
                    H.done ? X(H.value) : J(H.value).then(W, K)
                }
                V((Y = Y.apply(B, G || [])).next())
            })
        }, CqB = function(B, G) {
            var Z = {
                    label: 0,
                    sent: function() {
                        if (X[0] & 1) throw X[1];
                        return X[1]
                    },
                    trys: [],
                    ops: []
                },
                Y, J, X, I;
            return I = {
                next: W(0),
                throw: W(1),
                return: W(2)
            }, typeof Symbol === "function" && (I[Symbol.iterator] = function() {
                return this
            }), I;

            function W(V) {
                return function(H) {
                    return K([V, H])
                }
            }

            function K(V) {
                if (Y) throw TypeError("Generator is already executing.");
                while (Z) try {
                    if (Y = 1, J && (X = V[0] & 2 ? J.return : V[0] ? J.throw || ((X = J.return) && X.call(J), 0) : J.next) && !(X = X.call(J, V[1])).done) return X;
                    if (J = 0, X) V = [V[0] & 2, X.value];
                    switch (V[0]) {
                        case 0:
                        case 1:
                            X = V;
                            break;
                        case 4:
                            return Z.label++, {
                                value: V[1],
                                done: !1
                            };
                        case 5:
                            Z.label++, J = V[1], V = [0];
                            continue;
                        case 7:
                            V = Z.ops.pop(), Z.trys.pop();
                            continue;
                        default:
                            if ((X = Z.trys, !(X = X.length > 0 && X[X.length - 1])) && (V[0] === 6 || V[0] === 2)) {
                                Z = 0;
                                continue
                            }
                            if (V[0] === 3 && (!X || V[1] > X[0] && V[1] < X[3])) {
                                Z.label = V[1];
                                break
                            }
                            if (V[0] === 6 && Z.label < X[1]) {
                                Z.label = X[1], X = V;
                                break
                            }
                            if (X && Z.label < X[2]) {
                                Z.label = X[2], Z.ops.push(V);
                                break
                            }
                            if (X[2]) Z.ops.pop();
                            Z.trys.pop();
                            continue
                    }
                    V = G.call(B, Z)
                } catch (H) {
                    V = [6, H], J = 0
                } finally {
                    Y = X = 0
                }
                if (V[0] & 5) throw V[1];
                return {
                    value: V[0] ? V[1] : void 0,
                    done: !0
                }
            }
        }, TqB = function(B, G, Z, Y) {
            if (Y === void 0) Y = Z;
            B[Y] = G[Z]
        }, $qB = function(B, G) {
            for (var Z in B)
                if (Z !== "default" && !G.hasOwnProperty(Z)) G[Z] = B[Z]
        }, W01 = function(B) {
            var G = typeof Symbol === "function" && Symbol.iterator,
                Z = G && B[G],
                Y = 0;
            if (Z) return Z.call(B);
            if (B && typeof B.length === "number") return {
                next: function() {
                    if (B && Y >= B.length) B = void 0;
                    return {
                        value: B && B[Y++],
                        done: !B
                    }
                }
            };
            throw TypeError(G ? "Object is not iterable." : "Symbol.iterator is not defined.")
        }, Jo1 = function(B, G) {
            var Z = typeof Symbol === "function" && B[Symbol.iterator];
            if (!Z) return B;
            var Y = Z.call(B),
                J, X = [],
                I;
            try {
                while ((G === void 0 || G-- > 0) && !(J = Y.next()).done) X.push(J.value)
            } catch (W) {
                I = {
                    error: W
                }
            } finally {
                try {
                    if (J && !J.done && (Z = Y.return)) Z.call(Y)
                } finally {
                    if (I) throw I.error
                }
            }
            return X
        }, UqB = function() {
            for (var B = [], G = 0; G < arguments.length; G++) B = B.concat(Jo1(arguments[G]));
            return B
        }, wqB = function() {
            for (var B = 0, G = 0, Z = arguments.length; G < Z; G++) B += arguments[G].length;
            for (var Y = Array(B), J = 0, G = 0; G < Z; G++)
                for (var X = arguments[G], I = 0, W = X.length; I < W; I++, J++) Y[J] = X[I];
            return Y
        }, TJA = function(B) {
            return this instanceof TJA ? (this.v = B, this) : new TJA(B)
        }, qqB = function(B, G, Z) {
            if (!Symbol.asyncIterator) throw TypeError("Symbol.asyncIterator is not defined.");
            var Y = Z.apply(B, G || []),
                J, X = [];
            return J = {}, I("next"), I("throw"), I("return"), J[Symbol.asyncIterator] = function() {
                return this
            }, J;

            function I(F) {
                if (Y[F]) J[F] = function(E) {
                    return new Promise(function(z, $) {
                        X.push([F, E, z, $]) > 1 || W(F, E)
                    })
                }
            }

            function W(F, E) {
                try {
                    K(Y[F](E))
                } catch (z) {
                    D(X[0][3], z)
                }
            }

            function K(F) {
                F.value instanceof TJA ? Promise.resolve(F.value.v).then(V, H) : D(X[0][2], F)
            }

            function V(F) {
                W("next", F)
            }

            function H(F) {
                W("throw", F)
            }

            function D(F, E) {
                if (F(E), X.shift(), X.length) W(X[0][0], X[0][1])
            }
        }, NqB = function(B) {
            var G, Z;
            return G = {}, Y("next"), Y("throw", function(J) {
                throw J
            }), Y("return"), G[Symbol.iterator] = function() {
                return this
            }, G;

            function Y(J, X) {
                G[J] = B[J] ? function(I) {
                    return (Z = !Z) ? {
                        value: TJA(B[J](I)),
                        done: J === "return"
                    } : X ? X(I) : I
                } : X
            }
        }, LqB = function(B) {
            if (!Symbol.asyncIterator) throw TypeError("Symbol.asyncIterator is not defined.");
            var G = B[Symbol.asyncIterator],
                Z;
            return G ? G.call(B) : (B = typeof W01 === "function" ? W01(B) : B[Symbol.iterator](), Z = {}, Y("next"), Y("throw"), Y("return"), Z[Symbol.asyncIterator] = function() {
                return this
            }, Z);

            function Y(X) {
                Z[X] = B[X] && function(I) {
                    return new Promise(function(W, K) {
                        I = B[X](I), J(W, K, I.done, I.value)
                    })
                }
            }

            function J(X, I, W, K) {
                Promise.resolve(K).then(function(V) {
                    X({
                        value: V,
                        done: W
                    })
                }, I)
            }
        }, OqB = function(B, G) {
            if (Object.defineProperty) Object.defineProperty(B, "raw", {
                value: G
            });
            else B.raw = G;
            return B
        }, MqB = function(B) {
            if (B && B.__esModule) return B;
            var G = {};
            if (B != null) {
                for (var Z in B)
                    if (Object.hasOwnProperty.call(B, Z)) G[Z] = B[Z]
            }
            return G.default = B, G
        }, RqB = function(B) {
            return B && B.__esModule ? B : {
                default: B
            }
        }, _qB = function(B, G) {
            if (!G.has(B)) throw TypeError("attempted to get private field on non-instance");
            return G.get(B)
        }, jqB = function(B, G, Z) {
            if (!G.has(B)) throw TypeError("attempted to set private field on non-instance");
            return G.set(B, Z), Z
        }, A("__extends", KqB), A("__assign", VqB), A("__rest", HqB), A("__decorate", DqB), A("__param", FqB), A("__metadata", EqB), A("__awaiter", zqB), A("__generator", CqB), A("__exportStar", $qB), A("__createBinding", TqB), A("__values", W01), A("__read", Jo1), A("__spread", UqB), A("__spreadArrays", wqB), A("__await", TJA), A("__asyncGenerator", qqB), A("__asyncDelegator", NqB), A("__asyncValues", LqB), A("__makeTemplateObject", OqB), A("__importStar", MqB), A("__importDefault", RqB), A("__classPrivateFieldGet", _qB), A("__classPrivateFieldSet", jqB)
    })
});

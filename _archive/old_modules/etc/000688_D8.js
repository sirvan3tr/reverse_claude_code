var D8 = U((TJ) => {
    var LO9 = TJ && TJ.__awaiter || function(A, Q, B, G) {
            function Z(Y) {
                return Y instanceof B ? Y : new B(function(J) {
                    J(Y)
                })
            }
            return new(B || (B = Promise))(function(Y, J) {
                function X(K) {
                    try {
                        W(G.next(K))
                    } catch (V) {
                        J(V)
                    }
                }

                function I(K) {
                    try {
                        W(G.throw(K))
                    } catch (V) {
                        J(V)
                    }
                }

                function W(K) {
                    K.done ? Y(K.value) : Z(K.value).then(X, I)
                }
                W((G = G.apply(A, Q || [])).next())
            })
        },
        OO9 = TJ && TJ.__generator || function(A, Q) {
            var B = {
                    label: 0,
                    sent: function() {
                        if (Y[0] & 1) throw Y[1];
                        return Y[1]
                    },
                    trys: [],
                    ops: []
                },
                G, Z, Y, J;
            return J = {
                next: X(0),
                throw: X(1),
                return: X(2)
            }, typeof Symbol === "function" && (J[Symbol.iterator] = function() {
                return this
            }), J;

            function X(W) {
                return function(K) {
                    return I([W, K])
                }
            }

            function I(W) {
                if (G) throw TypeError("Generator is already executing.");
                while (B) try {
                    if (G = 1, Z && (Y = W[0] & 2 ? Z.return : W[0] ? Z.throw || ((Y = Z.return) && Y.call(Z), 0) : Z.next) && !(Y = Y.call(Z, W[1])).done) return Y;
                    if (Z = 0, Y) W = [W[0] & 2, Y.value];
                    switch (W[0]) {
                        case 0:
                        case 1:
                            Y = W;
                            break;
                        case 4:
                            return B.label++, {
                                value: W[1],
                                done: !1
                            };
                        case 5:
                            B.label++, Z = W[1], W = [0];
                            continue;
                        case 7:
                            W = B.ops.pop(), B.trys.pop();
                            continue;
                        default:
                            if ((Y = B.trys, !(Y = Y.length > 0 && Y[Y.length - 1])) && (W[0] === 6 || W[0] === 2)) {
                                B = 0;
                                continue
                            }
                            if (W[0] === 3 && (!Y || W[1] > Y[0] && W[1] < Y[3])) {
                                B.label = W[1];
                                break
                            }
                            if (W[0] === 6 && B.label < Y[1]) {
                                B.label = Y[1], Y = W;
                                break
                            }
                            if (Y && B.label < Y[2]) {
                                B.label = Y[2], B.ops.push(W);
                                break
                            }
                            if (Y[2]) B.ops.pop();
                            B.trys.pop();
                            continue
                    }
                    W = Q.call(A, B)
                } catch (K) {
                    W = [6, K], Z = 0
                } finally {
                    G = Y = 0
                }
                if (W[0] & 5) throw W[1];
                return {
                    value: W[0] ? W[1] : void 0,
                    done: !0
                }
            }
        },
        MO9 = TJ && TJ.__asyncValues || function(A) {
            if (!Symbol.asyncIterator) throw TypeError("Symbol.asyncIterator is not defined.");
            var Q = A[Symbol.asyncIterator],
                B;
            return Q ? Q.call(A) : (A = typeof tE1 === "function" ? tE1(A) : A[Symbol.iterator](), B = {}, G("next"), G("throw"), G("return"), B[Symbol.asyncIterator] = function() {
                return this
            }, B);

            function G(Y) {
                B[Y] = A[Y] && function(J) {
                    return new Promise(function(X, I) {
                        J = A[Y](J), Z(X, I, J.done, J.value)
                    })
                }
            }

            function Z(Y, J, X, I) {
                Promise.resolve(I).then(function(W) {
                    Y({
                        value: W,
                        done: X
                    })
                }, J)
            }
        },
        tE1 = TJ && TJ.__values || function(A) {
            var Q = typeof Symbol === "function" && Symbol.iterator,
                B = Q && A[Q],
                G = 0;
            if (B) return B.call(A);
            if (A && typeof A.length === "number") return {
                next: function() {
                    if (A && G >= A.length) A = void 0;
                    return {
                        value: A && A[G++],
                        done: !A
                    }
                }
            };
            throw TypeError(Q ? "Object is not iterable." : "Symbol.iterator is not defined.")
        };
    Object.defineProperty(TJ, "__esModule", {
        value: !0
    });
    TJ.fromReadableStreamLike = TJ.fromAsyncIterable = TJ.fromIterable = TJ.fromPromise = TJ.fromArrayLike = TJ.fromInteropObservable = TJ.innerFrom = void 0;
    var RO9 = CgA(),
        _O9 = iE1(),
        Z3A = JZ(),
        jO9 = nE1(),
        TO9 = aE1(),
        PO9 = oE1(),
        SO9 = sE1(),
        xy0 = $gA(),
        xO9 = vG(),
        yO9 = jE1(),
        vO9 = hEA();

    function kO9(A) {
        if (A instanceof Z3A.Observable) return A;
        if (A != null) {
            if (jO9.isInteropObservable(A)) return yy0(A);
            if (RO9.isArrayLike(A)) return vy0(A);
            if (_O9.isPromise(A)) return ky0(A);
            if (TO9.isAsyncIterable(A)) return eE1(A);
            if (SO9.isIterable(A)) return by0(A);
            if (xy0.isReadableStreamLike(A)) return fy0(A)
        }
        throw PO9.createInvalidObservableTypeError(A)
    }
    TJ.innerFrom = kO9;

    function yy0(A) {
        return new Z3A.Observable(function(Q) {
            var B = A[vO9.observable]();
            if (xO9.isFunction(B.subscribe)) return B.subscribe(Q);
            throw TypeError("Provided object does not correctly implement Symbol.observable")
        })
    }
    TJ.fromInteropObservable = yy0;

    function vy0(A) {
        return new Z3A.Observable(function(Q) {
            for (var B = 0; B < A.length && !Q.closed; B++) Q.next(A[B]);
            Q.complete()
        })
    }
    TJ.fromArrayLike = vy0;

    function ky0(A) {
        return new Z3A.Observable(function(Q) {
            A.then(function(B) {
                if (!Q.closed) Q.next(B), Q.complete()
            }, function(B) {
                return Q.error(B)
            }).then(null, yO9.reportUnhandledError)
        })
    }
    TJ.fromPromise = ky0;

    function by0(A) {
        return new Z3A.Observable(function(Q) {
            var B, G;
            try {
                for (var Z = tE1(A), Y = Z.next(); !Y.done; Y = Z.next()) {
                    var J = Y.value;
                    if (Q.next(J), Q.closed) return
                }
            } catch (X) {
                B = {
                    error: X
                }
            } finally {
                try {
                    if (Y && !Y.done && (G = Z.return)) G.call(Z)
                } finally {
                    if (B) throw B.error
                }
            }
            Q.complete()
        })
    }
    TJ.fromIterable = by0;

    function eE1(A) {
        return new Z3A.Observable(function(Q) {
            bO9(A, Q).catch(function(B) {
                return Q.error(B)
            })
        })
    }
    TJ.fromAsyncIterable = eE1;

    function fy0(A) {
        return eE1(xy0.readableStreamLikeToAsyncGenerator(A))
    }
    TJ.fromReadableStreamLike = fy0;

    function bO9(A, Q) {
        var B, G, Z, Y;
        return LO9(this, void 0, void 0, function() {
            var J, X;
            return OO9(this, function(I) {
                switch (I.label) {
                    case 0:
                        I.trys.push([0, 5, 6, 11]), B = MO9(A), I.label = 1;
                    case 1:
                        return [4, B.next()];
                    case 2:
                        if (G = I.sent(), !!G.done) return [3, 4];
                        if (J = G.value, Q.next(J), Q.closed) return [2];
                        I.label = 3;
                    case 3:
                        return [3, 1];
                    case 4:
                        return [3, 11];
                    case 5:
                        return X = I.sent(), Z = {
                            error: X
                        }, [3, 11];
                    case 6:
                        if (I.trys.push([6, , 9, 10]), !(G && !G.done && (Y = B.return))) return [3, 8];
                        return [4, Y.call(B)];
                    case 7:
                        I.sent(), I.label = 8;
                    case 8:
                        return [3, 10];
                    case 9:
                        if (Z) throw Z.error;
                        return [7];
                    case 10:
                        return [7];
                    case 11:
                        return Q.complete(), [2]
                }
            })
        })
    }
});

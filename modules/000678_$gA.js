var $gA = U((RO) => {
    var $O9 = RO && RO.__generator || function(A, Q) {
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
        G3A = RO && RO.__await || function(A) {
            return this instanceof G3A ? (this.v = A, this) : new G3A(A)
        },
        UO9 = RO && RO.__asyncGenerator || function(A, Q, B) {
            if (!Symbol.asyncIterator) throw TypeError("Symbol.asyncIterator is not defined.");
            var G = B.apply(A, Q || []),
                Z, Y = [];
            return Z = {}, J("next"), J("throw"), J("return"), Z[Symbol.asyncIterator] = function() {
                return this
            }, Z;

            function J(H) {
                if (G[H]) Z[H] = function(D) {
                    return new Promise(function(F, E) {
                        Y.push([H, D, F, E]) > 1 || X(H, D)
                    })
                }
            }

            function X(H, D) {
                try {
                    I(G[H](D))
                } catch (F) {
                    V(Y[0][3], F)
                }
            }

            function I(H) {
                H.value instanceof G3A ? Promise.resolve(H.value.v).then(W, K) : V(Y[0][2], H)
            }

            function W(H) {
                X("next", H)
            }

            function K(H) {
                X("throw", H)
            }

            function V(H, D) {
                if (H(D), Y.shift(), Y.length) X(Y[0][0], Y[0][1])
            }
        };
    Object.defineProperty(RO, "__esModule", {
        value: !0
    });
    RO.isReadableStreamLike = RO.readableStreamLikeToAsyncGenerator = void 0;
    var wO9 = vG();

    function qO9(A) {
        return UO9(this, arguments, function() {
            var B, G, Z, Y;
            return $O9(this, function(J) {
                switch (J.label) {
                    case 0:
                        B = A.getReader(), J.label = 1;
                    case 1:
                        J.trys.push([1, , 9, 10]), J.label = 2;
                    case 2:
                        return [4, G3A(B.read())];
                    case 3:
                        if (G = J.sent(), Z = G.value, Y = G.done, !Y) return [3, 5];
                        return [4, G3A(void 0)];
                    case 4:
                        return [2, J.sent()];
                    case 5:
                        return [4, G3A(Z)];
                    case 6:
                        return [4, J.sent()];
                    case 7:
                        return J.sent(), [3, 2];
                    case 8:
                        return [3, 10];
                    case 9:
                        return B.releaseLock(), [7];
                    case 10:
                        return [2]
                }
            })
        })
    }
    RO.readableStreamLikeToAsyncGenerator = qO9;

    function NO9(A) {
        return wO9.isFunction(A === null || A === void 0 ? void 0 : A.getReader)
    }
    RO.isReadableStreamLike = NO9
});

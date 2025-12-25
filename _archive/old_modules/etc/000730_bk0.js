var bk0 = U((W3A) => {
    var v_9 = W3A && W3A.__generator || function(A, Q) {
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
    };
    Object.defineProperty(W3A, "__esModule", {
        value: !0
    });
    W3A.generate = void 0;
    var kk0 = pD(),
        k_9 = mEA(),
        b_9 = lEA(),
        f_9 = Qz1();

    function h_9(A, Q, B, G, Z) {
        var Y, J, X, I;
        if (arguments.length === 1) Y = A, I = Y.initialState, Q = Y.condition, B = Y.iterate, J = Y.resultSelector, X = J === void 0 ? kk0.identity : J, Z = Y.scheduler;
        else if (I = A, !G || k_9.isScheduler(G)) X = kk0.identity, Z = G;
        else X = G;

        function W() {
            var K;
            return v_9(this, function(V) {
                switch (V.label) {
                    case 0:
                        K = I, V.label = 1;
                    case 1:
                        if (!(!Q || Q(K))) return [3, 4];
                        return [4, X(K)];
                    case 2:
                        V.sent(), V.label = 3;
                    case 3:
                        return K = B(K), [3, 1];
                    case 4:
                        return [2]
                }
            })
        }
        return b_9.defer(Z ? function() {
            return f_9.scheduleIterable(W(), Z)
        } : W)
    }
    W3A.generate = h_9
});

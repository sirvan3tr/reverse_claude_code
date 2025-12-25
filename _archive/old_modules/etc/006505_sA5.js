var sA5, P31, tA5 = ";var __w=require('worker_threads');__w.parentPort.on('message',function(m){onmessage({data:m})}),postMessage=function(m,t){__w.parentPort.postMessage(m,t)},close=process.exit;self=global",
    eA5, D$, A2A, qQ2, I70, W70, NQ2, LQ2 = function(A, Q) {
        var B = new A2A(31);
        for (var G = 0; G < 31; ++G) B[G] = Q += 1 << A[G - 1];
        var Z = new qQ2(B[30]);
        for (var G = 1; G < 30; ++G)
            for (var Y = B[G]; Y < B[G + 1]; ++Y) Z[Y] = Y - B[G] << 5 | G;
        return {
            b: B,
            r: Z
        }
    },
    OQ2, K70, A15, MQ2, RQ2, g6Z, y31, Ek, e3, SWA = function(A, Q, B) {
        var G = A.length,
            Z = 0,
            Y = new A2A(Q);
        for (; Z < G; ++Z)
            if (A[Z]) ++Y[A[Z] - 1];
        var J = new A2A(Q);
        for (Z = 1; Z < Q; ++Z) J[Z] = J[Z - 1] + Y[Z - 1] << 1;
        var X;
        if (B) {
            X = new A2A(1 << Q);
            var I = 15 - Q;
            for (Z = 0; Z < G; ++Z)
                if (A[Z]) {
                    var W = Z << 4 | A[Z],
                        K = Q - A[Z],
                        V = J[A[Z] - 1]++ << K;
                    for (var H = V | (1 << K) - 1; V <= H; ++V) X[y31[V] >> I] = W
                }
        } else {
            X = new A2A(G);
            for (Z = 0; Z < G; ++Z)
                if (A[Z]) X[Z] = y31[J[A[Z] - 1]++] >> 15 - A[Z]
        }
        return X
    },
    dTA, e3, e3, e3, e3, _Q2, e3, jQ2, TQ2, S31 = function(A) {
        var Q = A[0];
        for (var B = 1; B < A.length; ++B)
            if (A[B] > Q) Q = A[B];
        return Q
    },
    SR = function(A, Q, B) {
        var G = Q / 8 | 0;
        return (A[G] | A[G + 1] << 8) >> (Q & 7) & B
    },
    x31 = function(A, Q) {
        var B = Q / 8 | 0;
        return (A[B] | A[B + 1] << 8 | A[B + 2] << 16) >> (Q & 7)
    },
    PQ2 = function(A) {
        return (A + 7) / 8 | 0
    },
    v31 = function(A, Q, B) {
        if (Q == null || Q < 0) Q = 0;
        if (B == null || B > A.length) B = A.length;
        return new D$(A.subarray(Q, B))
    },
    SQ2, H$ = function(A, Q, B) {
        var G = Error(Q || SQ2[A]);
        if (G.code = A, Error.captureStackTrace) Error.captureStackTrace(G, H$);
        if (!B) throw G;
        return G
    },
    xQ2 = function(A, Q, B, G) {
        var Z = A.length,
            Y = G ? G.length : 0;
        if (!Z || Q.f && !Q.l) return B || new D$(0);
        var J = !B,
            X = J || Q.i != 2,
            I = Q.i;
        if (J) B = new D$(Z * 3);
        var W = function(qA) {
                var $A = B.length;
                if (qA > $A) {
                    var KA = new D$(Math.max($A * 2, qA));
                    KA.set(B), B = KA
                }
            },
            K = Q.f || 0,
            V = Q.p || 0,
            H = Q.b || 0,
            D = Q.l,
            F = Q.d,
            E = Q.m,
            z = Q.n,
            $ = Z * 8;
        do {
            if (!D) {
                K = SR(A, V, 1);
                var L = SR(A, V + 1, 3);
                if (V += 3, !L) {
                    var N = PQ2(V) + 4,
                        M = A[N - 4] | A[N - 3] << 8,
                        R = N + M;
                    if (R > Z) {
                        if (I) H$(0);
                        break
                    }
                    if (X) W(H + M);
                    B.set(A.subarray(N, R), H), Q.b = H += M, Q.p = V = R * 8, Q.f = K;
                    continue
                } else if (L == 1) D = jQ2, F = TQ2, E = 9, z = 5;
                else if (L == 2) {
                    var j = SR(A, V, 31) + 257,
                        P = SR(A, V + 10, 15) + 4,
                        b = j + SR(A, V + 5, 31) + 1;
                    V += 14;
                    var S = new D$(b),
                        u = new D$(19);
                    for (var g = 0; g < P; ++g) u[NQ2[g]] = SR(A, V + g * 3, 7);
                    V += P * 3;
                    var s = S31(u),
                        c = (1 << s) - 1,
                        v = SWA(u, s, 1);
                    for (var g = 0; g < b;) {
                        var d = v[SR(A, V, c)];
                        V += d & 15;
                        var N = d >> 4;
                        if (N < 16) S[g++] = N;
                        else {
                            var e = 0,
                                QA = 0;
                            if (N == 16) QA = 3 + SR(A, V, 3), V += 2, e = S[g - 1];
                            else if (N == 17) QA = 3 + SR(A, V, 7), V += 3;
                            else if (N == 18) QA = 11 + SR(A, V, 127), V += 7;
                            while (QA--) S[g++] = e
                        }
                    }
                    var TA = S.subarray(0, j),
                        wA = S.subarray(j);
                    E = S31(TA), z = S31(wA), D = SWA(TA, E, 1), F = SWA(wA, z, 1)
                } else H$(1);
                if (V > $) {
                    if (I) H$(0);
                    break
                }
            }
            if (X) W(H + 131072);
            var zA = (1 << E) - 1,
                SA = (1 << z) - 1,
                _A = V;
            for (;; _A = V) {
                var e = D[x31(A, V) & zA],
                    YA = e >> 4;
                if (V += e & 15, V > $) {
                    if (I) H$(0);
                    break
                }
                if (!e) H$(2);
                if (YA < 256) B[H++] = YA;
                else if (YA == 256) {
                    _A = V, D = null;
                    break
                } else {
                    var RA = YA - 254;
                    if (YA > 264) {
                        var g = YA - 257,
                            EA = I70[g];
                        RA = SR(A, V, (1 << EA) - 1) + K70[g], V += EA
                    }
                    var xA = F[x31(A, V) & SA],
                        DA = xA >> 4;
                    if (!xA) H$(3);
                    V += xA & 15;
                    var wA = RQ2[DA];
                    if (DA > 3) {
                        var EA = W70[DA];
                        wA += x31(A, V) & (1 << EA) - 1, V += EA
                    }
                    if (V > $) {
                        if (I) H$(0);
                        break
                    }
                    if (X) W(H + 131072);
                    var mA = H + RA;
                    if (H < wA) {
                        var AA = Y - wA,
                            WA = Math.min(wA, mA);
                        if (AA + H < 0) H$(3);
                        for (; H < WA; ++H) B[H] = G[AA + H]
                    }
                    for (; H < mA; ++H) B[H] = B[H - wA]
                }
            }
            if (Q.l = D, Q.p = _A, Q.b = H, Q.f = K, D) K = 1, Q.m = E, Q.d = F, Q.n = z
        } while (!K);
        return H != B.length && J ? v31(B, 0, H) : B.subarray(0, H)
    },
    Q15, B15 = function(A, Q) {
        var B = {};
        for (var G in A) B[G] = A[G];
        for (var G in Q) B[G] = Q[G];
        return B
    },
    UQ2 = function(A, Q, B) {
        var G = A(),
            Z = A.toString(),
            Y = Z.slice(Z.indexOf("[") + 1, Z.lastIndexOf("]")).replace(/\s+/g, "").split(",");
        for (var J = 0; J < G.length; ++J) {
            var X = G[J],
                I = Y[J];
            if (typeof X == "function") {
                Q += ";" + I + "=";
                var W = X.toString();
                if (X.prototype)
                    if (W.indexOf("[native code]") != -1) {
                        var K = W.indexOf(" ", 8) + 1;
                        Q += W.slice(K, W.indexOf("(", K))
                    } else {
                        Q += W;
                        for (var V in X.prototype) Q += ";" + I + ".prototype." + V + "=" + X.prototype[V].toString()
                    }
                else Q += W
            } else B[I] = X
        }
        return Q
    },
    T31, G15 = function(A) {
        var Q = [];
        for (var B in A)
            if (A[B].buffer) Q.push((A[B] = new A[B].constructor(A[B])).buffer);
        return Q
    },
    Z15 = function(A, Q, B, G) {
        if (!T31[B]) {
            var Z = "",
                Y = {},
                J = A.length - 1;
            for (var X = 0; X < J; ++X) Z = UQ2(A[X], Z, Y);
            T31[B] = {
                c: UQ2(A[J], Z, Y),
                e: Y
            }
        }
        var I = B15({}, T31[B].e);
        return eA5(T31[B].c + ";onmessage=function(e){for(var k in e.data)self[k]=e.data[k];onmessage=" + Q.toString() + "}", B, I, G15(I), G)
    },
    Y15 = function() {
        return [D$, A2A, qQ2, I70, W70, NQ2, K70, RQ2, jQ2, TQ2, y31, SQ2, SWA, S31, SR, x31, PQ2, v31, H$, xQ2, V70, yQ2, vQ2]
    },
    yQ2 = function(A) {
        return postMessage(A, [A.buffer])
    },
    vQ2 = function(A) {
        return A && {
            out: A.size && new D$(A.size),
            dictionary: A.dictionary
        }
    },
    J15 = function(A, Q, B, G, Z, Y) {
        var J = Z15(B, G, Z, function(X, I) {
            J.terminate(), Y(X, I)
        });
        return J.postMessage([A, Q], Q.consume ? [A.buffer] : []),
            function() {
                J.terminate()
            }
    },
    zk = function(A, Q) {
        return A[Q] | A[Q + 1] << 8
    },
    EP = function(A, Q) {
        return (A[Q] | A[Q + 1] << 8 | A[Q + 2] << 16 | A[Q + 3] << 24) >>> 0
    },
    J70 = function(A, Q) {
        return EP(A, Q) + EP(A, Q + 4) * 4294967296
    },
    X70, I15 = 0,
    W15 = function(A) {
        for (var Q = "", B = 0;;) {
            var G = A[B++],
                Z = (G > 127) + (G > 223) + (G > 239);
            if (B + Z > A.length) return {
                s: Q,
                r: v31(A, B - 1)
            };
            if (!Z) Q += String.fromCharCode(G);
            else if (Z == 3) G = ((G & 15) << 18 | (A[B++] & 63) << 12 | (A[B++] & 63) << 6 | A[B++] & 63) - 65536, Q += String.fromCharCode(55296 | G >> 10, 56320 | G & 1023);
            else if (Z & 1) Q += String.fromCharCode((G & 31) << 6 | A[B++] & 63);
            else Q += String.fromCharCode((G & 15) << 12 | (A[B++] & 63) << 6 | A[B++] & 63)
        }
    },
    V15 = function(A, Q) {
        return Q + 30 + zk(A, Q + 26) + zk(A, Q + 28)
    },
    H15 = function(A, Q, B) {
        var G = zk(A, Q + 28),
            Z = K15(A.subarray(Q + 46, Q + 46 + G), !(zk(A, Q + 8) & 2048)),
            Y = Q + 46 + G,
            J = EP(A, Q + 20),
            X = B && J == 4294967295 ? D15(A, Y) : [J, EP(A, Q + 24), EP(A, Q + 42)],
            I = X[0],
            W = X[1],
            K = X[2];
        return [zk(A, Q + 10), I, W, Z, Y + zk(A, Q + 30) + zk(A, Q + 32), K]
    },
    D15 = function(A, Q) {
        for (; zk(A, Q) != 1; Q += 4 + zk(A, Q + 2));
        return [J70(A, Q + 12), J70(A, Q + 4), J70(A, Q + 20)]
    },
    wQ2;

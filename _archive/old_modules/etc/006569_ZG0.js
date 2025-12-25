var ZG0 = U((a8Z, GG0) => {
    var Qo = d8();
    U7();
    JPA();
    yR();
    (function() {
        if (Qo.prime) {
            GG0.exports = Qo.prime;
            return
        }
        var A = GG0.exports = Qo.prime = Qo.prime || {},
            Q = Qo.jsbn.BigInteger,
            B = [6, 4, 2, 4, 2, 4, 6, 2],
            G = new Q(null);
        G.fromInt(30);
        var Z = function(V, H) {
            return V | H
        };
        A.generateProbablePrime = function(V, H, D) {
            if (typeof H === "function") D = H, H = {};
            H = H || {};
            var F = H.algorithm || "PRIMEINC";
            if (typeof F === "string") F = {
                name: F
            };
            F.options = F.options || {};
            var E = H.prng || Qo.random,
                z = {
                    nextBytes: function($) {
                        var L = E.getBytesSync($.length);
                        for (var N = 0; N < $.length; ++N) $[N] = L.charCodeAt(N)
                    }
                };
            if (F.name === "PRIMEINC") return Y(V, z, F.options, D);
            throw Error("Invalid prime generation algorithm: " + F.name)
        };

        function Y(V, H, D, F) {
            if ("workers" in D) return I(V, H, D, F);
            return J(V, H, D, F)
        }

        function J(V, H, D, F) {
            var E = W(V, H),
                z = 0,
                $ = K(E.bitLength());
            if ("millerRabinTests" in D) $ = D.millerRabinTests;
            var L = 10;
            if ("maxBlockTime" in D) L = D.maxBlockTime;
            X(E, V, H, z, $, L, F)
        }

        function X(V, H, D, F, E, z, $) {
            var L = +new Date;
            do {
                if (V.bitLength() > H) V = W(H, D);
                if (V.isProbablePrime(E)) return $(null, V);
                V.dAddOffset(B[F++ % 8], 0)
            } while (z < 0 || +new Date - L < z);
            Qo.util.setImmediate(function() {
                X(V, H, D, F, E, z, $)
            })
        }

        function I(V, H, D, F) {
            if (typeof Worker > "u") return J(V, H, D, F);
            var E = W(V, H),
                z = D.workers,
                $ = D.workLoad || 100,
                L = $ * 30 / 8,
                N = D.workerScript || "forge/prime.worker.js";
            if (z === -1) return Qo.util.estimateCores(function(R, j) {
                if (R) j = 2;
                z = j - 1, M()
            });
            M();

            function M() {
                z = Math.max(1, z);
                var R = [];
                for (var j = 0; j < z; ++j) R[j] = new Worker(N);
                var P = z;
                for (var j = 0; j < z; ++j) R[j].addEventListener("message", S);
                var b = !1;

                function S(u) {
                    if (b) return;
                    --P;
                    var g = u.data;
                    if (g.found) {
                        for (var s = 0; s < R.length; ++s) R[s].terminate();
                        return b = !0, F(null, new Q(g.prime, 16))
                    }
                    if (E.bitLength() > V) E = W(V, H);
                    var c = E.toString(16);
                    u.target.postMessage({
                        hex: c,
                        workLoad: $
                    }), E.dAddOffset(L, 0)
                }
            }
        }

        function W(V, H) {
            var D = new Q(V, H),
                F = V - 1;
            if (!D.testBit(F)) D.bitwiseTo(Q.ONE.shiftLeft(F), Z, D);
            return D.dAddOffset(31 - D.mod(G).byteValue(), 0), D
        }

        function K(V) {
            if (V <= 100) return 27;
            if (V <= 150) return 18;
            if (V <= 200) return 15;
            if (V <= 250) return 12;
            if (V <= 300) return 9;
            if (V <= 350) return 8;
            if (V <= 400) return 7;
            if (V <= 500) return 6;
            if (V <= 600) return 5;
            if (V <= 800) return 4;
            if (V <= 1250) return 3;
            return 2
        }
    })()
});

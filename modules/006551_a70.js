var a70 = U((d8Z, c92) => {
    var qk = d8();
    U7();
    var K51 = null;
    if (qk.util.isNodejs && !qk.options.usePureJavaScript && !process.versions["node-webkit"]) K51 = LA("crypto");
    var MB5 = c92.exports = qk.prng = qk.prng || {};
    MB5.create = function(A) {
        var Q = {
                plugin: A,
                key: null,
                seed: null,
                time: null,
                reseeds: 0,
                generated: 0,
                keyBytes: ""
            },
            B = A.md,
            G = Array(32);
        for (var Z = 0; Z < 32; ++Z) G[Z] = B.create();
        Q.pools = G, Q.pool = 0, Q.generate = function(W, K) {
            if (!K) return Q.generateSync(W);
            var V = Q.plugin.cipher,
                H = Q.plugin.increment,
                D = Q.plugin.formatKey,
                F = Q.plugin.formatSeed,
                E = qk.util.createBuffer();
            Q.key = null, z();

            function z($) {
                if ($) return K($);
                if (E.length() >= W) return K(null, E.getBytes(W));
                if (Q.generated > 1048575) Q.key = null;
                if (Q.key === null) return qk.util.nextTick(function() {
                    Y(z)
                });
                var L = V(Q.key, Q.seed);
                Q.generated += L.length, E.putBytes(L), Q.key = D(V(Q.key, H(Q.seed))), Q.seed = F(V(Q.key, Q.seed)), qk.util.setImmediate(z)
            }
        }, Q.generateSync = function(W) {
            var K = Q.plugin.cipher,
                V = Q.plugin.increment,
                H = Q.plugin.formatKey,
                D = Q.plugin.formatSeed;
            Q.key = null;
            var F = qk.util.createBuffer();
            while (F.length() < W) {
                if (Q.generated > 1048575) Q.key = null;
                if (Q.key === null) J();
                var E = K(Q.key, Q.seed);
                Q.generated += E.length, F.putBytes(E), Q.key = H(K(Q.key, V(Q.seed))), Q.seed = D(K(Q.key, Q.seed))
            }
            return F.getBytes(W)
        };

        function Y(W) {
            if (Q.pools[0].messageLength >= 32) return X(), W();
            var K = 32 - Q.pools[0].messageLength << 5;
            Q.seedFile(K, function(V, H) {
                if (V) return W(V);
                Q.collect(H), X(), W()
            })
        }

        function J() {
            if (Q.pools[0].messageLength >= 32) return X();
            var W = 32 - Q.pools[0].messageLength << 5;
            Q.collect(Q.seedFileSync(W)), X()
        }

        function X() {
            Q.reseeds = Q.reseeds === 4294967295 ? 0 : Q.reseeds + 1;
            var W = Q.plugin.md.create();
            W.update(Q.keyBytes);
            var K = 1;
            for (var V = 0; V < 32; ++V) {
                if (Q.reseeds % K === 0) W.update(Q.pools[V].digest().getBytes()), Q.pools[V].start();
                K = K << 1
            }
            Q.keyBytes = W.digest().getBytes(), W.start(), W.update(Q.keyBytes);
            var H = W.digest().getBytes();
            Q.key = Q.plugin.formatKey(Q.keyBytes), Q.seed = Q.plugin.formatSeed(H), Q.generated = 0
        }

        function I(W) {
            var K = null,
                V = qk.util.globalScope,
                H = V.crypto || V.msCrypto;
            if (H && H.getRandomValues) K = function(R) {
                return H.getRandomValues(R)
            };
            var D = qk.util.createBuffer();
            if (K)
                while (D.length() < W) {
                    var F = Math.max(1, Math.min(W - D.length(), 65536) / 4),
                        E = new Uint32Array(Math.floor(F));
                    try {
                        K(E);
                        for (var z = 0; z < E.length; ++z) D.putInt32(E[z])
                    } catch (R) {
                        if (!(typeof QuotaExceededError < "u" && R instanceof QuotaExceededError)) throw R
                    }
                }
            if (D.length() < W) {
                var $, L, N, M = Math.floor(Math.random() * 65536);
                while (D.length() < W) {
                    L = 16807 * (M & 65535), $ = 16807 * (M >> 16), L += ($ & 32767) << 16, L += $ >> 15, L = (L & 2147483647) + (L >> 31), M = L & 4294967295;
                    for (var z = 0; z < 3; ++z) N = M >>> (z << 3), N ^= Math.floor(Math.random() * 256), D.putByte(N & 255)
                }
            }
            return D.getBytes(W)
        }
        if (K51) Q.seedFile = function(W, K) {
            K51.randomBytes(W, function(V, H) {
                if (V) return K(V);
                K(null, H.toString())
            })
        }, Q.seedFileSync = function(W) {
            return K51.randomBytes(W).toString()
        };
        else Q.seedFile = function(W, K) {
            try {
                K(null, I(W))
            } catch (V) {
                K(V)
            }
        }, Q.seedFileSync = I;
        return Q.collect = function(W) {
            var K = W.length;
            for (var V = 0; V < K; ++V) Q.pools[Q.pool].update(W.substr(V, 1)), Q.pool = Q.pool === 31 ? 0 : Q.pool + 1
        }, Q.collectInt = function(W, K) {
            var V = "";
            for (var H = 0; H < K; H += 8) V += String.fromCharCode(W >> H & 255);
            Q.collect(V)
        }, Q.registerWorker = function(W) {
            if (W === self) Q.seedFile = function(V, H) {
                function D(F) {
                    var E = F.data;
                    if (E.forge && E.forge.prng) self.removeEventListener("message", D), H(E.forge.prng.err, E.forge.prng.bytes)
                }
                self.addEventListener("message", D), self.postMessage({
                    forge: {
                        prng: {
                            needed: V
                        }
                    }
                })
            };
            else {
                var K = function(V) {
                    var H = V.data;
                    if (H.forge && H.forge.prng) Q.seedFile(H.forge.prng.needed, function(D, F) {
                        W.postMessage({
                            forge: {
                                prng: {
                                    err: D,
                                    bytes: F
                                }
                            }
                        })
                    })
                };
                W.addEventListener("message", K)
            }
        }, Q
    }
});

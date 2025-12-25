var mm2 = U((nnZ, um2) => {
    var Rn5 = gI1().MissingRef;
    um2.exports = gm2;

    function gm2(A, Q, B) {
        var G = this;
        if (typeof this._opts.loadSchema != "function") throw Error("options.loadSchema should be a function");
        if (typeof Q == "function") B = Q, Q = void 0;
        var Z = Y(A).then(function() {
            var X = G._addSchema(A, void 0, Q);
            return X.validate || J(X)
        });
        if (B) Z.then(function(X) {
            B(null, X)
        }, B);
        return Z;

        function Y(X) {
            var I = X.$schema;
            return I && !G.getSchema(I) ? gm2.call(G, {
                $ref: I
            }, !0) : Promise.resolve()
        }

        function J(X) {
            try {
                return G._compile(X)
            } catch (W) {
                if (W instanceof Rn5) return I(W);
                throw W
            }

            function I(W) {
                var K = W.missingSchema;
                if (D(K)) throw Error("Schema " + K + " is loaded but " + W.missingRef + " cannot be resolved");
                var V = G._loadingSchemas[K];
                if (!V) V = G._loadingSchemas[K] = G._opts.loadSchema(K), V.then(H, H);
                return V.then(function(F) {
                    if (!D(K)) return Y(F).then(function() {
                        if (!D(K)) G.addSchema(F, K, void 0, Q)
                    })
                }).then(function() {
                    return J(X)
                });

                function H() {
                    delete G._loadingSchemas[K]
                }

                function D(F) {
                    return G._refs[F] || G._schemas[F]
                }
            }
        }
    }
});

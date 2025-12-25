var LdQ = U((sAG, NdQ) => {
    var NI8 = FoA();
    NdQ.exports = (A) => {
        return (Q) => {
            return function(G, Z) {
                return Q(G, new NI8({
                    ...G,
                    retryOptions: {
                        ...A,
                        ...G.retryOptions
                    }
                }, {
                    handler: Z,
                    dispatch: Q
                }))
            }
        }
    }
});

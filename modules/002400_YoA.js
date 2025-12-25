var YoA = U((wAG, MgQ) => {
    var pZ8 = ZoA();

    function cZ8({
        maxRedirections: A
    }) {
        return (Q) => {
            return function(G, Z) {
                let {
                    maxRedirections: Y = A
                } = G;
                if (!Y) return Q(G, Z);
                let J = new pZ8(Q, Y, G, Z);
                return G = {
                    ...G,
                    maxRedirections: 0
                }, Q(G, J)
            }
        }
    }
    MgQ.exports = cZ8
});

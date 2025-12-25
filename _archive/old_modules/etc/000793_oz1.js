var oz1 = U((zh0) => {
    Object.defineProperty(zh0, "__esModule", {
        value: !0
    });
    zh0.first = void 0;
    var nS9 = Jc(),
        aS9 = af(),
        oS9 = F3A(),
        rS9 = D3A(),
        sS9 = E3A(),
        tS9 = pD();

    function eS9(A, Q) {
        var B = arguments.length >= 2;
        return function(G) {
            return G.pipe(A ? aS9.filter(function(Z, Y) {
                return A(Z, Y, G)
            }) : tS9.identity, oS9.take(1), B ? rS9.defaultIfEmpty(Q) : sS9.throwIfEmpty(function() {
                return new nS9.EmptyError
            }))
        }
    }
    zh0.first = eS9
});

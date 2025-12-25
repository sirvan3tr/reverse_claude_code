var dz1 = U((af0) => {
    Object.defineProperty(af0, "__esModule", {
        value: !0
    });
    af0.elementAt = void 0;
    var nf0 = Yz1(),
        zS9 = af(),
        CS9 = E3A(),
        $S9 = D3A(),
        US9 = F3A();

    function wS9(A, Q) {
        if (A < 0) throw new nf0.ArgumentOutOfRangeError;
        var B = arguments.length >= 2;
        return function(G) {
            return G.pipe(zS9.filter(function(Z, Y) {
                return Y === A
            }), US9.take(1), B ? $S9.defaultIfEmpty(Q) : CS9.throwIfEmpty(function() {
                return new nf0.ArgumentOutOfRangeError
            }))
        }
    }
    af0.elementAt = wS9
});

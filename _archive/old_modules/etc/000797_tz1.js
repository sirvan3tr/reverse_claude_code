var tz1 = U((Lh0) => {
    Object.defineProperty(Lh0, "__esModule", {
        value: !0
    });
    Lh0.last = void 0;
    var Dx9 = Jc(),
        Fx9 = af(),
        Ex9 = bgA(),
        zx9 = E3A(),
        Cx9 = D3A(),
        $x9 = pD();

    function Ux9(A, Q) {
        var B = arguments.length >= 2;
        return function(G) {
            return G.pipe(A ? Fx9.filter(function(Z, Y) {
                return A(Z, Y, G)
            }) : $x9.identity, Ex9.takeLast(1), B ? Cx9.defaultIfEmpty(Q) : zx9.throwIfEmpty(function() {
                return new Dx9.EmptyError
            }))
        }
    }
    Lh0.last = Ux9
});

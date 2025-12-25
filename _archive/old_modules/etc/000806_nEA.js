var nEA = U((uh0) => {
    Object.defineProperty(uh0, "__esModule", {
        value: !0
    });
    uh0.multicast = void 0;
    var lx9 = uEA(),
        gh0 = vG(),
        ix9 = iEA();

    function nx9(A, Q) {
        var B = gh0.isFunction(A) ? A : function() {
            return A
        };
        if (gh0.isFunction(Q)) return ix9.connect(Q, {
            connector: B
        });
        return function(G) {
            return new lx9.ConnectableObservable(G, B)
        }
    }
    uh0.multicast = nx9
});

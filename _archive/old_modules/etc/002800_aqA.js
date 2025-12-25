var aqA = U((YAB) => {
    Object.defineProperty(YAB, "__esModule", {
        value: !0
    });
    YAB.ROOT_CONTEXT = YAB.createContextKey = void 0;

    function DS8(A) {
        return Symbol.for(A)
    }
    YAB.createContextKey = DS8;
    class NsA {
        constructor(A) {
            let Q = this;
            Q._currentContext = A ? new Map(A) : new Map, Q.getValue = (B) => Q._currentContext.get(B), Q.setValue = (B, G) => {
                let Z = new NsA(Q._currentContext);
                return Z._currentContext.set(B, G), Z
            }, Q.deleteValue = (B) => {
                let G = new NsA(Q._currentContext);
                return G._currentContext.delete(B), G
            }
        }
    }
    YAB.ROOT_CONTEXT = new NsA
});

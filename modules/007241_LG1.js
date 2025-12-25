var LG1 = U((VW2) => {
    Object.defineProperty(VW2, "__esModule", {
        value: !0
    });
    VW2.createDenyListAttributesProcessor = VW2.createAllowListAttributesProcessor = VW2.createMultiAttributesProcessor = VW2.createNoopAttributesProcessor = void 0;
    class XW2 {
        process(A, Q) {
            return A
        }
    }
    class IW2 {
        _processors;
        constructor(A) {
            this._processors = A
        }
        process(A, Q) {
            let B = A;
            for (let G of this._processors) B = G.process(B, Q);
            return B
        }
    }
    class WW2 {
        _allowedAttributeNames;
        constructor(A) {
            this._allowedAttributeNames = A
        }
        process(A, Q) {
            let B = {};
            return Object.keys(A).filter((G) => this._allowedAttributeNames.includes(G)).forEach((G) => B[G] = A[G]), B
        }
    }
    class KW2 {
        _deniedAttributeNames;
        constructor(A) {
            this._deniedAttributeNames = A
        }
        process(A, Q) {
            let B = {};
            return Object.keys(A).filter((G) => !this._deniedAttributeNames.includes(G)).forEach((G) => B[G] = A[G]), B
        }
    }

    function BV5() {
        return JV5
    }
    VW2.createNoopAttributesProcessor = BV5;

    function GV5(A) {
        return new IW2(A)
    }
    VW2.createMultiAttributesProcessor = GV5;

    function ZV5(A) {
        return new WW2(A)
    }
    VW2.createAllowListAttributesProcessor = ZV5;

    function YV5(A) {
        return new KW2(A)
    }
    VW2.createDenyListAttributesProcessor = YV5;
    var JV5 = new XW2
});
